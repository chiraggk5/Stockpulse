// Day 10 · F10: Prove Zero Overselling, Idempotency, Self-Healing TTL & State Machine
import crypto from 'node:crypto';
import http from 'node:http';
import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import { createApp } from '../src/app.js';
import { pool, closePool } from '../src/db/pool.js';
import { runMigrations } from '../db/migrate.js';
import { reclaimExpiredReservations } from '../src/workers/ttlWorker.js';

let server;
let baseUrl;
let testSaleId;
let testProductId;

beforeAll(async () => {
  await runMigrations();
  const app = createApp();
  server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
});

beforeEach(async () => {
  testSaleId = crypto.randomUUID();
  testProductId = crypto.randomUUID();

  await pool.query(
    `INSERT INTO flash_sales (id, name, starts_at, ends_at, is_active)
     VALUES ($1, 'Test Flash Sale', NOW() - INTERVAL '1 minute', NOW() + INTERVAL '1 hour', TRUE)`,
    [testSaleId]
  );

  await pool.query(
    `INSERT INTO products (id, sale_id, sku, name, price_cents, total_stock, available_stock)
     VALUES ($1, $2, $3, 'Test Keyboard', 14900, 50, 50)`,
    [testProductId, testSaleId, `SKU-${testProductId.slice(0, 8)}`]
  );
});

afterAll(async () => {
  await new Promise((resolve) => server.close(resolve));
  await closePool();
});

async function postReserve({ productId = testProductId, userId, idempotencyKey, quantity = 1 }) {
  const res = await fetch(`${baseUrl}/api/reservations`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Idempotency-Key': idempotencyKey || crypto.randomUUID(),
    },
    body: JSON.stringify({ productId, userId, quantity }),
  });
  return { status: res.status, body: await res.json() };
}

describe('StockPulse v1.0 Core Guarantees', () => {
  it('Zero overselling: 200 parallel reserves on stock 50 yield exactly 50 holds', async () => {
    const requests = Array.from({ length: 200 }, (_, i) =>
      postReserve({ userId: `buyer-${i}` })
    );
    const results = await Promise.all(requests);

    const created = results.filter((r) => r.status === 201);
    const soldOut = results.filter((r) => r.status === 409);

    expect(created.length).toBe(50);
    expect(soldOut.length).toBe(150);

    const prod = await pool.query('SELECT available_stock FROM products WHERE id = $1', [
      testProductId,
    ]);
    expect(prod.rows[0].available_stock).toBe(0);

    const holds = await pool.query(
      `SELECT COUNT(*)::int AS cnt FROM reservations WHERE product_id = $1 AND status = 'HELD'`,
      [testProductId]
    );
    expect(holds.rows[0].cnt).toBe(50);
  });

  it('Idempotency: 10 parallel retries with the same key create exactly 1 hold', async () => {
    const sharedKey = crypto.randomUUID();
    const results = await Promise.all(
      Array.from({ length: 10 }, () =>
        postReserve({ userId: 'retry-buyer', idempotencyKey: sharedKey })
      )
    );

    const okStatuses = results.filter((r) => r.status === 201 || r.status === 200);
    expect(okStatuses.length).toBe(10);

    const uniqueIds = new Set(results.map((r) => r.body.reservation.id));
    expect(uniqueIds.size).toBe(1);

    const prod = await pool.query('SELECT available_stock FROM products WHERE id = $1', [
      testProductId,
    ]);
    expect(prod.rows[0].available_stock).toBe(49);
  });

  it('Self-healing TTL: expired holds transition to EXPIRED and return stock', async () => {
    // Create 5 holds
    await Promise.all(
      Array.from({ length: 5 }, (_, i) => postReserve({ userId: `ttl-buyer-${i}` }))
    );

    const afterReserve = await pool.query(
      'SELECT available_stock FROM products WHERE id = $1',
      [testProductId]
    );
    expect(afterReserve.rows[0].available_stock).toBe(45);

    // Run worker with fake future clock (+15 minutes)
    const futureNow = new Date(Date.now() + 15 * 60 * 1000);
    const summary = await reclaimExpiredReservations({ now: futureNow, batchSize: 100 });
    expect(summary.expiredCount).toBeGreaterThanOrEqual(5);

    const afterReclaim = await pool.query(
      'SELECT available_stock FROM products WHERE id = $1',
      [testProductId]
    );
    expect(afterReclaim.rows[0].available_stock).toBe(50);
  });

  it('State machine: confirming a cancelled hold is rejected with 409', async () => {
    const { body } = await postReserve({ userId: 'fsm-buyer' });
    const reservationId = body.reservation.id;

    const cancelRes = await fetch(`${baseUrl}/api/reservations/${reservationId}/cancel`, {
      method: 'POST',
    });
    expect(cancelRes.status).toBe(200);

    const confirmRes = await fetch(`${baseUrl}/api/reservations/${reservationId}/confirm`, {
      method: 'POST',
    });
    expect(confirmRes.status).toBe(409);

    const prod = await pool.query('SELECT available_stock FROM products WHERE id = $1', [
      testProductId,
    ]);
    expect(prod.rows[0].available_stock).toBe(50);
  });
});
