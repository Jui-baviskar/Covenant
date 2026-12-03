import type { Server } from 'node:http';
import app from './app.js';
import { env } from './config/env.js';

const server: Server = app.listen(env.PORT, () => {
  console.info(`COVENANT API listening on http://localhost:${String(env.PORT)} (${env.NODE_ENV})`);
});

const shutdown = (signal: string): void => {
  console.info(`\n${signal} received. Shutting down gracefully...`);
  server.close((err) => {
    if (err) {
      console.error('Error during server shutdown:', err);
      process.exit(1);
    }
    console.info('HTTP server closed.');
    process.exit(0);
  });

  setTimeout(() => {
    console.error('Forced shutdown after timeout.');
    process.exit(1);
  }, 10_000).unref();
};

process.on('SIGINT', () => {
  shutdown('SIGINT');
});
process.on('SIGTERM', () => {
  shutdown('SIGTERM');
});
