import { pool, withTransaction } from '../db/pool.js';
import { env } from '../config/env.js';
import { AppError } from '../errors/AppError.js';
import { emitStockUpdate } from '../realtime/socket.js';

/**
 * Day 4 (F3) & Day 6 (F5):
 * Atomically reserves stock using SELECT ... FOR UPDATE on a dedicated transaction client,
 * enforcing zero overselling and idempotency via UNIQUE (idempotency_key).
 */
export async function createReservation({
  productId,
  userId,
  quantity = 1,
  idempotencyKey,
  ttlSeconds = env.reservationTtlSeconds,
}) {
  let result;
  try {
    result = await withTransaction(async (client) => {
      // 1. Fast-path idempotency check inside the transaction
      const existing = await client.query(
        `SELECT r.*, p.name AS product_name, p.price_cents, p.available_stock, p.total_stock
         FROM reservations r
         JOIN products p ON p.id = r.product_id
         WHERE r.idempotency_key = $1`,
        [idempotencyKey]
      );
      if (existing.rows.length > 0) {
        const row = existing.rows[0];
        return {
          idempotentReplay: true,
          reservation: formatReservation(row),
          product: {
            id: row.product_id,
            sale_id: row.sale_id,
            available_stock: row.available_stock,
            total_stock: row.total_stock,
          },
        };
      }

      // 2. Lock the single product row to serialize concurrent buyers
      const prodRes = await client.query(
        `SELECT id, sale_id, name, price_cents, available_stock, total_stock
         FROM products
         WHERE id = $1
         FOR UPDATE`,
        [productId]
      );
      if (prodRes.rows.length === 0) {
        throw new AppError(404, 'PRODUCT_NOT_FOUND', 'Product not found.');
      }

      const product = prodRes.rows[0];
      if (product.available_stock < quantity) {
        throw new AppError(409, 'SOLD_OUT', 'Insufficient stock available for this product.', {
          availableStock: product.available_stock,
        });
      }

      // 3. Decrement stock (also protected by CHECK (available_stock >= 0))
      const updatedProd = await client.query(
        `UPDATE products
         SET available_stock = available_stock - $1
         WHERE id = $2
         RETURNING id, sale_id, name, price_cents, available_stock, total_stock`,
        [quantity, productId]
      );

      // 4. Insert HELD reservation with server-computed expiry
      const insertRes = await client.query(
        `INSERT INTO reservations (sale_id, product_id, user_id, quantity, status, idempotency_key, expires_at)
         VALUES ($1, $2, $3, $4, 'HELD', $5, NOW() + ($6 * INTERVAL '1 second'))
         RETURNING *`,
        [product.sale_id, productId, userId, quantity, idempotencyKey, ttlSeconds]
      );

      return {
        idempotentReplay: false,
        reservation: formatReservation({
          ...insertRes.rows[0],
          product_name: updatedProd.rows[0].name,
          price_cents: updatedProd.rows[0].price_cents,
        }),
        product: updatedProd.rows[0],
      };
    });
  } catch (err) {
    // Handle concurrent duplicate-key race cleanly: return the winning reservation
    if (err?.code === '23505' && err?.constraint === 'reservations_idempotency_key_key') {
      const replay = await pool.query(
        `SELECT r.*, p.name AS product_name, p.price_cents, p.available_stock, p.total_stock
         FROM reservations r
         JOIN products p ON p.id = r.product_id
         WHERE r.idempotency_key = $1`,
        [idempotencyKey]
      );
      if (replay.rows.length > 0) {
        const row = replay.rows[0];
        return {
          idempotentReplay: true,
          reservation: formatReservation(row),
          product: {
            id: row.product_id,
            sale_id: row.sale_id,
            available_stock: row.available_stock,
            total_stock: row.total_stock,
          },
          serverTime: new Date().toISOString(),
        };
      }
    }
    throw err;
  }

  // Day 8: Broadcast strictly AFTER COMMIT so rolled-back holds never leak to clients
  if (!result.idempotentReplay) {
    emitStockUpdate(result.product.sale_id, result.product);
  }

  return {
    ...result,
    serverTime: new Date().toISOString(),
  };
}

/**
 * Day 9 (F8): Transition HELD -> CONFIRMED and create an Order row.
 */
export async function confirmReservation(reservationId) {
  const result = await withTransaction(async (client) => {
    const resRow = await client.query(
      `SELECT r.*, p.name AS product_name, p.price_cents
       FROM reservations r
       JOIN products p ON p.id = r.product_id
       WHERE r.id = $1
       FOR UPDATE OF r`,
      [reservationId]
    );
    if (resRow.rows.length === 0) {
      throw new AppError(404, 'RESERVATION_NOT_FOUND', 'Reservation not found.');
    }

    const r = resRow.rows[0];
    if (r.status === 'CONFIRMED') {
      const existingOrder = await client.query(
        'SELECT * FROM orders WHERE reservation_id = $1',
        [reservationId]
      );
      return { reservation: formatReservation(r), order: existingOrder.rows[0] || null };
    }

    if (r.status !== 'HELD') {
      throw new AppError(
        409,
        'INVALID_STATE_TRANSITION',
        `Cannot confirm reservation in status '${r.status}'.`
      );
    }

    const nowCheck = await client.query('SELECT NOW() > $1 AS is_expired', [r.expires_at]);
    if (nowCheck.rows[0].is_expired) {
      throw new AppError(409, 'RESERVATION_EXPIRED', 'Reservation hold has expired.');
    }

    const updated = await client.query(
      `UPDATE reservations
       SET status = 'CONFIRMED', updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [reservationId]
    );

    const totalCents = r.price_cents * r.quantity;
    const orderRes = await client.query(
      `INSERT INTO orders (reservation_id, product_id, user_id, quantity, total_cents)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [reservationId, r.product_id, r.user_id, r.quantity, totalCents]
    );

    return {
      reservation: formatReservation({
        ...updated.rows[0],
        product_name: r.product_name,
        price_cents: r.price_cents,
      }),
      order: orderRes.rows[0],
    };
  });

  return { ...result, serverTime: new Date().toISOString() };
}

/**
 * Day 9 (F8): Transition HELD -> CANCELLED and atomically return stock.
 */
export async function cancelReservation(reservationId) {
  const result = await withTransaction(async (client) => {
    const resRow = await client.query(
      `SELECT r.*, p.name AS product_name, p.price_cents
       FROM reservations r
       JOIN products p ON p.id = r.product_id
       WHERE r.id = $1
       FOR UPDATE OF r`,
      [reservationId]
    );
    if (resRow.rows.length === 0) {
      throw new AppError(404, 'RESERVATION_NOT_FOUND', 'Reservation not found.');
    }

    const r = resRow.rows[0];
    if (r.status !== 'HELD') {
      throw new AppError(
        409,
        'INVALID_STATE_TRANSITION',
        `Cannot cancel reservation in status '${r.status}'.`
      );
    }

    const updated = await client.query(
      `UPDATE reservations
       SET status = 'CANCELLED', updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [reservationId]
    );

    const prod = await client.query(
      `UPDATE products
       SET available_stock = available_stock + $1
       WHERE id = $2
       RETURNING id, sale_id, available_stock, total_stock`,
      [r.quantity, r.product_id]
    );

    return {
      reservation: formatReservation({
        ...updated.rows[0],
        product_name: r.product_name,
        price_cents: r.price_cents,
      }),
      product: prod.rows[0],
    };
  });

  // Broadcast restock strictly AFTER COMMIT
  emitStockUpdate(result.product.sale_id, result.product);
  return { ...result, serverTime: new Date().toISOString() };
}

export async function getReservation(reservationId) {
  const { rows } = await pool.query(
    `SELECT r.*, p.name AS product_name, p.price_cents
     FROM reservations r
     JOIN products p ON p.id = r.product_id
     WHERE r.id = $1`,
    [reservationId]
  );
  if (rows.length === 0) {
    throw new AppError(404, 'RESERVATION_NOT_FOUND', 'Reservation not found.');
  }
  return {
    reservation: formatReservation(rows[0]),
    serverTime: new Date().toISOString(),
  };
}

function formatReservation(row) {
  return {
    id: row.id,
    saleId: row.sale_id,
    productId: row.product_id,
    productName: row.product_name,
    priceCents: row.price_cents,
    userId: row.user_id,
    quantity: row.quantity,
    status: row.status,
    idempotencyKey: row.idempotency_key,
    expiresAt: row.expires_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
