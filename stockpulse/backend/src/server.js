import http from 'node:http';
import { createApp } from './app.js';
import { env } from './config/env.js';
import { closePool, getPoolStats } from './db/pool.js';
import { initSocketServer, closeSocketServer } from './realtime/socket.js';
import { startTtlWorker } from './workers/ttlWorker.js';

const app = createApp();
const httpServer = http.createServer(app);
initSocketServer(httpServer);

const ttlWorker = startTtlWorker();

httpServer.listen(env.port, () => {
  console.log(
    JSON.stringify({
      level: 'info',
      event: 'server_started',
      port: env.port,
      env: env.nodeEnv,
    })
  );
});

let shuttingDown = false;

async function gracefulShutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  console.log(JSON.stringify({ level: 'info', event: 'shutdown_started', signal }));

  // Force exit if draining stalls
  const forceTimer = setTimeout(() => {
    console.error('[shutdown] Timed out waiting for connections; forcing exit.');
    process.exit(1);
  }, 10000);
  forceTimer.unref?.();

  ttlWorker.stop();
  await closeSocketServer();
  await new Promise((resolve) => httpServer.close(() => resolve()));
  await closePool();

  console.log(
    JSON.stringify({
      level: 'info',
      event: 'shutdown_complete',
      pool: getPoolStats(),
    })
  );
  process.exit(0);
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
