import express from 'express';
import cors from 'cors';
import portfolioRoutes from './routes/portfolioRoutes.js';
import { errorMiddleware } from './middleware/errorMiddleware.js';

export function createApp() {
  const app = express();
  const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

  app.use(
    cors({
      origin: clientOrigin,
    })
  );

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.use('/api', portfolioRoutes);
  app.use(errorMiddleware);

  return app;
}
