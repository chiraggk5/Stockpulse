import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
dotenv.config();

function parsePositiveInt(value, fallback) {
  const n = Number.parseInt(value, 10);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

export const env = {
  port: parsePositiveInt(process.env.PORT, 4000),
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  databaseUrl:
    process.env.DATABASE_URL ||
    'postgres://stockpulse:stockpulse@localhost:5432/stockpulse',
  pgPoolMax: parsePositiveInt(process.env.PG_POOL_MAX, 20),
  pgIdleTimeoutMs: parsePositiveInt(process.env.PG_IDLE_TIMEOUT_MS, 30000),
  pgConnectionTimeoutMs: parsePositiveInt(process.env.PG_CONNECTION_TIMEOUT_MS, 5000),
  reservationTtlSeconds: parsePositiveInt(process.env.RESERVATION_TTL_SECONDS, 600),
  ttlWorkerIntervalMs: parsePositiveInt(process.env.TTL_WORKER_INTERVAL_MS, 5000),
  ttlWorkerBatchSize: parsePositiveInt(process.env.TTL_WORKER_BATCH_SIZE, 100),
};
