import crypto from 'node:crypto';
import cors from 'cors';
import helmet from 'helmet';
import { env } from '../config/env.js';

export function applySecurityMiddleware(app) {
  app.disable('x-powered-by');
  app.use(helmet());
  app.use(
    cors({
      origin: env.corsOrigin.split(',').map((s) => s.trim()),
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Idempotency-Key', 'X-User-Role'],
    })
  );

  app.use((req, res, next) => {
    req.requestId = crypto.randomUUID();
    res.setHeader('X-Request-Id', req.requestId);
    next();
  });
}
