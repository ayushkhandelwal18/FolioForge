import { createRequire } from 'module';
import { getDocument, OPS, ImageKind, VerbosityLevel } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { PNG } from 'pngjs';
import { AppError } from '../utils/appError.js';

const require = createRequire(import.meta.url);
const URL_IN_TEXT_REGEX =
  /(?:https?:\/\/|www\.)[^\s<>()\]"']+|(?:[a-z0-9-]+\.)+(?:com|io|dev|org|net|ai|app|me|co|edu|in|uk)\/[^\s<>()\]"']*/gi;

const MIN_READABLE_CHARS = 40;

function multiplyMatrices(m1, m2) {
  return [
    m1[0] * m2[0] + m1[2] * m2[1],
    m1[1] * m2[0] + m1[3] * m2[1],
    m1[0] * m2[2] + m1[2] * m2[3],
    m1[1] * m2[2] + m1[3] * m2[3],
    m1[0] * m2[4] + m1[2] * m2[5] + m1[4],
    m1[1] * m2[4] + m1[3] * m2[5] + m1[5],
  ];
}

function buildTextLines(items) {
  const positioned = items
    .filter((item) => typeof item.str === 'string' && item.str.trim().length > 0)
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

function getImageObject(page, name) {
  return new Promise((resolve) => {
    let settled = false;
    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        resolve(null);
      }
    }, 300);

    try {
      const store = name.startsWith('g_') ? page.commonObjs : page.objs;
      store.get(name, (obj) => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          resolve(obj || null);
        }
      });
    } catch {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        resolve(null);
      }
    }
  });
}

function toRgbaBuffer(img) {
  const { width, height, kind, data } = img;
  if (!width || !height || !data) return null;

  const rgba = Buffer.alloc(width * height * 4);
  const pixelCount = width * height;

  if (kind === ImageKind.RGBA_32BPP) {
    if (data.length < pixelCount * 4) return null;
    rgba.set(data.subarray(0, pixelCount * 4));
    return rgba;
  }

  if (kind === ImageKind.RGB_24BPP) {
    if (data.length < pixelCount * 3) return null;
    for (let i = 0, j = 0; i < pixelCount; i++, j += 3) {
      const k = i * 4;
      rgba[k] = data[j];
      rgba[k + 1] = data[j + 1];
      rgba[k + 2] = data[j + 2];
      rgba[k + 3] = 255;
    }
    return rgba;
  }

  return null;
}

function looksLikePhoto(rgba, width, height) {
  const totalPixels = width * height;
  const step = Math.max(1, Math.floor(totalPixels / 1500));
  const colorBuckets = new Set();
  let opaqueCount = 0;
  let sampled = 0;
  let lumaSum = 0;
  let lumaSqSum = 0;

  for (let i = 0; i < totalPixels; i += step) {
    const idx = i * 4;
    const r = rgba[idx];
    const g = rgba[idx + 1];
    const b = rgba[idx + 2];
    const a = rgba[idx + 3];
    sampled++;
    if (a < 128) continue;
    opaqueCount++;

    // Quantize to 5-bit per channel to distinguish photographic gradients from flat logos/icons
    const bucket = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
    colorBuckets.add(bucket);

    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    lumaSum += luma;
    lumaSqSum += luma * luma;
  }

  if (opaqueCount < sampled * 0.4) return false;
  if (colorBuckets.size < 45) return false;

  const mean = lumaSum / opaqueCount;
  const variance = lumaSqSum / opaqueCount - mean * mean;
  return variance > 180;
}

function encodePngDataUrl(rgba, width, height) {
  const png = new PNG({ width, height });
  rgba.copy(png.data);
  const buffer = PNG.sync.write(png);
  return `data:image/png;base64,${buffer.toString('base64')}`;
}

async function extractProfilePhoto(page) {
  const viewport = page.getViewport({ scale: 1.0 });
  const pageWidth = viewport.width;
  const pageHeight = viewport.height;
  const opList = await page.getOperatorList();

  let ctm = [1, 0, 0, 1, 0, 0];
  const stack = [];
  const candidates = [];

  for (let i = 0; i < opList.fnArray.length; i++) {
    const fn = opList.fnArray[i];
    const args = opList.argsArray[i];

    if (fn === OPS.save) {
      stack.push([...ctm]);
    } else if (fn === OPS.restore) {
      ctm = stack.pop() || [1, 0, 0, 1, 0, 0];
    } else if (fn === OPS.transform && Array.isArray(args)) {
      ctm = multiplyMatrices(ctm, args);
    } else if (fn === OPS.paintImageXObject || fn === OPS.paintInlineImageXObject) {
      const renderedWidth = Math.hypot(ctm[0], ctm[1]);
      const renderedHeight = Math.hypot(ctm[2], ctm[3]);
      const originY = ctm[5];

      // Ignore tiny icons, wide banners, and full-page backgrounds
      if (renderedWidth < 36 || renderedHeight < 36) continue;
      if (renderedWidth > pageWidth * 0.55 || renderedHeight > pageHeight * 0.55) continue;

      const renderedRatio = renderedWidth / renderedHeight;
      if (renderedRatio < 0.55 || renderedRatio > 1.65) continue;

      const img =
        fn === OPS.paintInlineImageXObject
          ? args[0]
          : await getImageObject(page, args[0]);

      if (!img || img.width < 80 || img.height < 80) continue;

      const pixelRatio = img.width / img.height;
      if (pixelRatio < 0.55 || pixelRatio > 1.65) continue;

      const rgba = toRgbaBuffer(img);
      if (!rgba || !looksLikePhoto(rgba, img.width, img.height)) continue;

      candidates.push({
        rgba,
        width: img.width,
        height: img.height,
        area: img.width * img.height,
        isUpperHalf: originY >= pageHeight * 0.4,
      });
    }
  }

  if (candidates.length === 0 || candidates.length > 2) {
    // If no clear portrait or multiple ambiguous photo-like images exist, skip
    return null;
  }

  candidates.sort((a, b) => {
    if (a.isUpperHalf !== b.isUpperHalf) return a.isUpperHalf ? -1 : 1;
    return b.area - a.area;
  });

  const best = candidates[0];
  return encodePngDataUrl(best.rgba, best.width, best.height);
}

export async function extractPdfContent(buffer) {
  let pdf;
  try {
    const loadingTask = getDocument({
      data: new Uint8Array(buffer),
      verbosity: VerbosityLevel.ERRORS,
      isEvalSupported: false,
      standardFontDataUrl: `${require.resolve('pdfjs-dist/package.json').replace('package.json', '')}standard_fonts/`,
    });
    pdf = await loadingTask.promise;
  } catch (err) {
    if (err?.name === 'PasswordException') {
      throw new AppError(400, 'PASSWORD_PROTECTED', 'This PDF is password protected. Please upload an unlocked PDF.');
    }
    throw new AppError(400, 'CORRUPT_PDF', 'Could not read this PDF file. It may be corrupted or invalid.');
  }

  try {
    const pageTexts = [];
    const allLinks = [];
    let photoDataUrl = null;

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

      if (pageNum === 1) {
        try {
          photoDataUrl = await extractProfilePhoto(page);
        } catch {
          photoDataUrl = null;
        }
      }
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
      photoDataUrl,
    };
  } finally {
    await pdf.destroy();
  }
}
