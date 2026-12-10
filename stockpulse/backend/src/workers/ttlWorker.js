import { withTransaction } from '../db/pool.js';
import { env } from '../config/env.js';
import { emitStockRestocked, emitStockUpdate } from '../realtime/socket.js';

/**
 * Day 7 (F6): Self-healing TTL expiry worker.
 * Uses composite index (status, expires_at) to reclaim expired HELD reservations
 * and return stock in one transaction. Accepts `now` for deterministic tests (Day 10).
 */
export async function reclaimExpiredReservations({
  batchSize = env.ttlWorkerBatchSize,
  now = new Date(),
} = {}) {
  const restockedBySale = new Map();

  const summary = await withTransaction(async (client) => {
    const expiredRes = await client.query(
      `SELECT id, sale_id, product_id, quantity
       FROM reservations
       WHERE status = 'HELD' AND expires_at <= $1
       ORDER BY expires_at ASC
       LIMIT $2
       FOR UPDATE SKIP LOCKED`,
      [now.toISOString(), batchSize]
    );

    if (expiredRes.rows.length === 0) {
      return { expiredCount: 0, restoredUnits: 0, products: [] };
    }

    const reservationIds = expiredRes.rows.map((r) => r.id);
    await client.query(
      `UPDATE reservations
       SET status = 'EXPIRED', updated_at = NOW()
       WHERE id = ANY($1::uuid[])`,
      [reservationIds]
    );

    // Aggregate units per product and sort by product_id to prevent deadlocks
    const qtyByProduct = new Map();
    for (const row of expiredRes.rows) {
      qtyByProduct.set(row.product_id, (qtyByProduct.get(row.product_id) || 0) + row.quantity);
    }

    const sortedProductIds = [...qtyByProduct.keys()].sort();
    const updatedProducts = [];

    for (const productId of sortedProductIds) {
      const qty = qtyByProduct.get(productId);
      const prodRes = await client.query(
        `UPDATE products
         SET available_stock = available_stock + $1
         WHERE id = $2
         RETURNING id, sale_id, available_stock, total_stock`,
        [qty, productId]
      );
      if (prodRes.rows.length > 0) {
        const prod = prodRes.rows[0];
        updatedProducts.push({ ...prod, restoredUnits: qty });
        if (!restockedBySale.has(prod.sale_id)) {
          restockedBySale.set(prod.sale_id, []);
        }
        restockedBySale.get(prod.sale_id).push({
          productId: prod.id,
          availableStock: prod.available_stock,
          totalStock: prod.total_stock,
          restoredUnits: qty,
        });
      }
    }

    const restoredUnits = [...qtyByProduct.values()].reduce((a, b) => a + b, 0);
    return {
      expiredCount: reservationIds.length,
      restoredUnits,
      products: updatedProducts,
    };
  });

  // Broadcast restocks strictly AFTER COMMIT
  for (const [saleId, updates] of restockedBySale.entries()) {
    emitStockRestocked(saleId, updates);
    for (const p of summary.products.filter((x) => x.sale_id === saleId)) {
      emitStockUpdate(saleId, p);
    }
  }

  return summary;
}

/**
 * Drift-safe polling loop (schedules next tick after current tick finishes).
 */
export function startTtlWorker({
  intervalMs = env.ttlWorkerIntervalMs,
  batchSize = env.ttlWorkerBatchSize,
} = {}) {
  let stopped = false;
  let timer = null;

  async function tick() {
    if (stopped) return;
    try {
      const result = await reclaimExpiredReservations({ batchSize });
      if (result.expiredCount > 0) {
        console.log(
          JSON.stringify({
            level: 'info',
            component: 'ttl-worker',
            expiredCount: result.expiredCount,
            restoredUnits: result.restoredUnits,
          })
        );
      }
    } catch (err) {
      console.error('[ttl-worker] Tick failed:', err.message);
    } finally {
      if (!stopped) {
        timer = setTimeout(tick, intervalMs);
        timer.unref?.();
      }
    }
  }

  timer = setTimeout(tick, intervalMs);
  timer.unref?.();

  return {
    stop() {
      stopped = true;
      if (timer) clearTimeout(timer);
    },
  };
}
