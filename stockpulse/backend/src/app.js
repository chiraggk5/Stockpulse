import express from 'express';
import { applySecurityMiddleware } from './middleware/security.js';
import { healthRouter } from './routes/health.js';
import { authRouter } from './routes/auth.js';
import { salesRouter } from './routes/sales.js';
import { reservationsRouter } from './routes/reservations.js';
import { adminRouter } from './routes/admin.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

export function createApp() {
  const app = express();

  applySecurityMiddleware(app);
  app.use(express.json({ limit: '16kb' }));

  app.use(healthRouter);
  app.use('/api/auth', authRouter);
  app.use('/api/sales', salesRouter);
  app.use('/api/reservations', reservationsRouter);
  app.use('/api/admin', adminRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
