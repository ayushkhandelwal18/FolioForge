import { extractPdfContent } from '../services/pdfService.js';
import { generatePortfolioFromText } from '../services/llmService.js';

export async function createPortfolio(req, res, next) {
  try {
    const { text, links, allowedUrls } = await extractPdfContent(req.file.buffer);
    const portfolio = await generatePortfolioFromText({ text, links, allowedUrls });

    res.json({
      portfolio,
    });
  } catch (err) {
    next(err);
  }
}
