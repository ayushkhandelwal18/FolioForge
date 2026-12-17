import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { createApp } from './app.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const port = Number(process.env.PORT) || 5000;
const app = createApp();

const server = app.listen(port, () => {
  console.log(`FolioForge backend listening on http://localhost:${port}`);
});

// Keep sockets alive longer than Vite proxy reuse window and allow slow LLM responses
server.keepAliveTimeout = 65000;
server.headersTimeout = 66000;
server.requestTimeout = 120000;

process.on('unhandledRejection', (reason) => {
  console.error('[FolioForge] Unhandled promise rejection:', reason?.message || reason);
});

process.on('uncaughtException', (err) => {
  console.error('[FolioForge] Uncaught exception:', err?.message || err);
});
