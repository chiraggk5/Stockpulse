import { Router } from 'express';
import { pool, getPoolStats } from '../db/pool.js';

export const healthRouter = Router();

healthRouter.get('/health', async (_req, res, next) => {
  try {
    await pool.query('SELECT 1');
    res.json({
      status: 'ok',
      serverTime: new Date().toISOString(),
      pool: getPoolStats(),
    });
  } catch (err) {
    next(err);
  }
});
