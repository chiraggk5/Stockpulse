import { Router } from 'express';
import { pool } from '../db/pool.js';
import { AppError } from '../errors/AppError.js';

export const authRouter = Router();

authRouter.get('/accounts', async (_req, res, next) => {
  try {
    const { rows } = await pool.query(
      'SELECT id, email, name, role FROM users ORDER BY role DESC, email ASC'
    );
    res.json({ accounts: rows });
  } catch (err) {
    next(err);
  }
});

authRouter.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body ?? {};
    if (typeof email !== 'string' || typeof password !== 'string') {
      throw new AppError(400, 'INVALID_CREDENTIALS', 'Email and password are required.');
    }
    const { rows } = await pool.query(
      'SELECT id, email, name, role, password FROM users WHERE LOWER(email) = LOWER($1)',
      [email.trim()]
    );
    if (rows.length === 0 || rows[0].password !== password) {
      throw new AppError(401, 'INVALID_CREDENTIALS', 'Invalid email or password.');
    }
    const { id, email: userEmail, name, role } = rows[0];
    res.json({ user: { id, email: userEmail, name, role } });
  } catch (err) {
    next(err);
  }
});
