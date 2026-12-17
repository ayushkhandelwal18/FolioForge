import path from 'path';
import { createRequire } from 'module';
import { getDocument, VerbosityLevel } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { AppError } from '../utils/appError.js';

const require = createRequire(import.meta.url);
const PDFJS_DIR = path.dirname(require.resolve('pdfjs-dist/package.json'));
const STANDARD_FONTS_DIR = `${path.join(PDFJS_DIR, 'standard_fonts').replace(/\\/g, '/')}/`;
const CMAPS_DIR = `${path.join(PDFJS_DIR, 'cmaps').replace(/\\/g, '/')}/`;

const URL_IN_TEXT_REGEX =
  /(?:https?:\/\/|www\.)[^\s<>()\]"']+|(?:[a-z0-9-]+\.)+(?:com|io|dev|org|net|ai|app|me|co|edu|in|uk)\/[^\s<>()\]"']*/gi;

const MIN_READABLE_CHARS = 40;

function buildTextLines(items) {
  const positioned = items
    .filter(
      (item) =>
        typeof item.str === 'string' &&
        item.str.trim().length > 0 &&
        Array.isArray(item.transform) &&
        item.transform.length >= 6
    )
    .map((item) => {
      const [, , , , x, y] = item.transform;
      const height = Math.max(Math.abs(item.height || item.transform[3] || 10), 6);
      const width = Math.max(item.width || 0, 0);
      return {
        str: item.str,
        x1: x,
        y1: y,
        x2: x + width,
        y2: y + height,
        x,
        y,
        height,
      };
    });

  // Group items into visual lines by y-coordinate (PDF origin is bottom-left)
  positioned.sort((a, b) => b.y - a.y || a.x - b.x);

  const lines = [];
  for (const item of positioned) {
    const existing = lines.find((line) => Math.abs(line.y - item.y) <= Math.max(3, item.height * 0.4));
    if (existing) {
      existing.items.push(item);
    } else {
      lines.push({ y: item.y, items: [item] });
    }
  }

  for (const line of lines) {
    line.items.sort((a, b) => a.x - b.x);
    let text = '';
    let prevEnd = null;
    for (const item of line.items) {
      if (prevEnd !== null && item.x - prevEnd > 2.5 && !text.endsWith(' ') && !item.str.startsWith(' ')) {
        text += ' ';
      }
      text += item.str;
      prevEnd = item.x2;
    }
    line.text = text.replace(/\s+/g, ' ').trim();
  }

  return { positioned, lines };
}

function boxesOverlap(a, b, pad = 4) {
  return (
    a.x1 <= b.x2 + pad &&
    a.x2 >= b.x1 - pad &&
    a.y1 <= b.y2 + pad &&
    a.y2 >= b.y1 - pad
  );
}

function matchLinksToText(annotations, positioned, lines) {
  const results = [];

  for (const ann of annotations) {
    if (ann.subtype !== 'Link') continue;
    const rawUrl = ann.url || ann.unsafeUrl || '';
    if (!rawUrl || !/^https?:\/\//i.test(rawUrl)) continue;
    if (!Array.isArray(ann.rect) || ann.rect.length < 4) continue;

    const rect = {
      x1: Math.min(ann.rect[0], ann.rect[2]),
      y1: Math.min(ann.rect[1], ann.rect[3]),
      x2: Math.max(ann.rect[0], ann.rect[2]),
      y2: Math.max(ann.rect[1], ann.rect[3]),
    };

    const matchedItems = positioned.filter((item) => boxesOverlap(item, rect, 4));
    const anchorText = matchedItems.map((m) => m.str).join(' ').replace(/\s+/g, ' ').trim();

    const midY = (rect.y1 + rect.y2) / 2;
    let nearestLineIdx = -1;
    let bestDist = Infinity;
    for (let i = 0; i < lines.length; i++) {
      const dist = Math.abs(lines[i].y - midY);
      if (dist < bestDist) {
        bestDist = dist;
        nearestLineIdx = i;
      }
    }

    let context = '';
    if (nearestLineIdx !== -1 && bestDist < 20) {
      const parts = [];
      if (nearestLineIdx > 0) parts.push(lines[nearestLineIdx - 1].text);
      parts.push(lines[nearestLineIdx].text);
      context = parts.filter(Boolean).join(' | ');
    }

    results.push({
      url: rawUrl.trim(),
      anchorText: anchorText || '(icon/unlabeled link)',
      context,
    });
  }

  return results;
}

export async function extractPdfContent(buffer) {
  let pdf;
  try {
    const loadingTask = getDocument({
      data: new Uint8Array(buffer),
      verbosity: VerbosityLevel.ERRORS,
      isEvalSupported: false,
      standardFontDataUrl: STANDARD_FONTS_DIR,
      cMapUrl: CMAPS_DIR,
      cMapPacked: true,
    });
    pdf = await loadingTask.promise;
  } catch (err) {
    if (err?.name === 'PasswordException') {
      throw new AppError(400, 'PASSWORD_PROTECTED', 'This PDF is password protected. Please upload an unlocked PDF.');
    }
    console.warn('[FolioForge] PDF load error:', err?.name || 'Error', err?.message || err);
    throw new AppError(400, 'CORRUPT_PDF', 'Could not read this PDF file. It may be corrupted or invalid.');
  }

  try {
    const pageTexts = [];
    const allLinks = [];

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const [textContent, annotations] = await Promise.all([
        page.getTextContent(),
        page.getAnnotations({ intent: 'display' }),
      ]);

      const { positioned, lines } = buildTextLines(textContent.items);
      const pageText = lines.map((l) => l.text).join('\n');
      if (pageText) pageTexts.push(pageText);

      const pageLinks = matchLinksToText(annotations, positioned, lines);
      allLinks.push(...pageLinks);
    }

    const fullText = pageTexts.join('\n\n').trim();
    const readableChars = fullText.replace(/\s+/g, '').length;

    if (readableChars < MIN_READABLE_CHARS) {
      throw new AppError(
        422,
        'NO_READABLE_TEXT',
        'No readable text was found in this PDF. Scanned or image-only PDFs are not supported.'
      );
    }

    const textUrls = fullText.match(URL_IN_TEXT_REGEX) || [];
    const allowedUrls = [
      ...new Set([
        ...allLinks.map((l) => l.url),
        ...textUrls.map((u) => u.replace(/[.,;)]+$/, '')),
      ]),
    ];

    return {
      text: fullText,
      links: allLinks,
      allowedUrls,
    };
  } finally {
    try {
      await pdf.destroy();
    } catch {
      // Ignore cleanup errors on malformed PDF streams
    }
  }
}
