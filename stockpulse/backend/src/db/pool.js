import pg from 'pg';
import { env } from '../config/env.js';

const { Pool } = pg;

export const pool = new Pool({
  connectionString: env.databaseUrl,
  max: env.pgPoolMax,
  idleTimeoutMillis: env.pgIdleTimeoutMs,
  connectionTimeoutMillis: env.pgConnectionTimeoutMs,
  ssl: env.nodeEnv === 'production' ? { rejectUnauthorized: false } : false,
});

pool.on('error', (err) => {
  console.error('[pg.Pool] Unexpected idle client error:', err.message);
});

export function getPoolStats() {
  return {
    totalCount: pool.totalCount,
    idleCount: pool.idleCount,
    waitingCount: pool.waitingCount,
    max: env.pgPoolMax,
  };
}

/**
 * Runs a callback inside BEGIN ... COMMIT on a single dedicated client.
 * Guarantees ROLLBACK on error and client.release() in finally.
 */
export async function withTransaction(fn, { isolationLevel } = {}) {
  const client = await pool.connect();
  try {
    if (isolationLevel) {
      await client.query(`BEGIN TRANSACTION ISOLATION LEVEL ${isolationLevel}`);
    } else {
      await client.query('BEGIN');
    }
    const result = await fn(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    try {
      await client.query('ROLLBACK');
    } catch (rollbackErr) {
      console.error('[pg.Pool] ROLLBACK failed:', rollbackErr.message);
    }
    throw err;
  } finally {
    client.release();
  }
}

/**
 * Day 11: Retries SERIALIZABLE transactions on SQLSTATE 40001 (serialization_failure).
 */
export async function withSerializableRetry(fn, maxRetries = 3) {
  let attempt = 0;
  while (true) {
    try {
      return await withTransaction(fn, { isolationLevel: 'SERIALIZABLE' });
    } catch (err) {
      if (err?.code === '40001' && attempt < maxRetries) {
        attempt += 1;
        const backoffMs = 15 * 2 ** attempt + Math.floor(Math.random() * 15);
        await new Promise((r) => setTimeout(r, backoffMs));
        continue;
      }
      throw err;
    }
  }
}

export async function closePool() {
  await pool.end();
}
