import { Router } from 'express';
import { pool } from '../db/pool.js';
import { requireUuidParam } from '../middleware/validate.js';
import { AppError } from '../errors/AppError.js';

export const salesRouter = Router();

salesRouter.get('/', async (_req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, name, starts_at, ends_at, is_active
       FROM flash_sales
       ORDER BY created_at DESC`
    );
    res.json({
      sales: rows.map((s) => ({
        id: s.id,
        name: s.name,
        startsAt: s.starts_at,
        endsAt: s.ends_at,
        isActive: s.is_active,
      })),
      serverTime: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
});

salesRouter.get('/:saleId/products', requireUuidParam('saleId'), async (req, res, next) => {
  try {
    const { saleId } = req.params;
    const saleCheck = await pool.query(
      'SELECT id, name, starts_at, ends_at, is_active FROM flash_sales WHERE id = $1',
      [saleId]
    );
    if (saleCheck.rows.length === 0) {
      throw new AppError(404, 'SALE_NOT_FOUND', 'Flash sale not found.');
    }

    const { rows } = await pool.query(
      `SELECT id, sale_id, sku, category, name, description, price_cents, total_stock, available_stock, image_url
       FROM products
       WHERE sale_id = $1
       ORDER BY sku ASC`,
      [saleId]
    );

    res.json({
      sale: {
        id: saleCheck.rows[0].id,
        name: saleCheck.rows[0].name,
        startsAt: saleCheck.rows[0].starts_at,
        endsAt: saleCheck.rows[0].ends_at,
        isActive: saleCheck.rows[0].is_active,
      },
      products: rows.map((p) => ({
        id: p.id,
        saleId: p.sale_id,
        sku: p.sku,
        category: p.category,
        name: p.name,
        description: p.description,
        priceCents: p.price_cents,
        totalStock: p.total_stock,
        availableStock: p.available_stock,
        image: p.image_url,
      })),
      serverTime: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
});
