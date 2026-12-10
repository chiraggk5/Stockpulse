import { Router } from 'express';
import { pool, withTransaction } from '../db/pool.js';
import { AppError } from '../errors/AppError.js';
import { requireUuidParam } from '../middleware/validate.js';
import { emitStockUpdate } from '../realtime/socket.js';
import { reclaimExpiredReservations } from '../workers/ttlWorker.js';

export const adminRouter = Router();

function requireAdminRole(req, _res, next) {
  if (req.get('X-User-Role') !== 'admin') {
    return next(new AppError(403, 'FORBIDDEN', 'Admin role required.'));
  }
  return next();
}

adminRouter.use(requireAdminRole);

adminRouter.get('/overview', async (_req, res, next) => {
  try {
    const [holdsRes, ordersRes] = await Promise.all([
      pool.query(
        `SELECT r.id, r.product_id, r.user_id, r.quantity, r.status, r.expires_at, r.created_at,
                p.name AS product_name, p.sku, p.price_cents
         FROM reservations r
         JOIN products p ON p.id = r.product_id
         ORDER BY r.created_at DESC
         LIMIT 100`
      ),
      pool.query(
        `SELECT o.id, o.reservation_id, o.user_id, o.quantity, o.total_cents, o.created_at,
                p.name AS product_name, p.sku
         FROM orders o
         JOIN products p ON p.id = o.product_id
         ORDER BY o.created_at DESC
         LIMIT 100`
      ),
    ]);
    res.json({
      reservations: holdsRes.rows,
      orders: ordersRes.rows,
      serverTime: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
});

adminRouter.post('/products/:id/restock', requireUuidParam('id'), async (req, res, next) => {
  try {
    const delta = Number.parseInt(req.body?.delta ?? 10, 10);
    if (!Number.isInteger(delta) || delta < 1 || delta > 500) {
      throw new AppError(400, 'INVALID_DELTA', 'delta must be an integer between 1 and 500.');
    }
    const product = await withTransaction(async (client) => {
      const { rows } = await client.query(
        `UPDATE products
         SET total_stock = total_stock + $1,
             available_stock = available_stock + $1
         WHERE id = $2
         RETURNING id, sale_id, sku, name, total_stock, available_stock`,
        [delta, req.params.id]
      );
      if (rows.length === 0) {
        throw new AppError(404, 'PRODUCT_NOT_FOUND', 'Product not found.');
      }
      return rows[0];
    });
    emitStockUpdate(product.sale_id, product);
    res.json({ product });
  } catch (err) {
    next(err);
  }
});

adminRouter.post('/ttl/sweep', async (_req, res, next) => {
  try {
    const summary = await reclaimExpiredReservations({ now: new Date(Date.now() + 3600 * 1000) });
    res.json({ summary });
  } catch (err) {
    next(err);
  }
});
