import { Router } from 'express';
import { uploadResumeMiddleware } from '../middleware/uploadMiddleware.js';
import { createPortfolio } from '../controllers/portfolioController.js';

const router = Router();

router.post('/portfolio', uploadResumeMiddleware, createPortfolio);

export default router;
