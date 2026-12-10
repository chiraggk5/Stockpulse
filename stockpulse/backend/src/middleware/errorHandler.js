import { AppError } from '../errors/AppError.js';

export function notFoundHandler(_req, res) {
  res.status(404).json({
    error: {
      code: 'NOT_FOUND',
      message: 'Route not found.',
    },
  });
}

export function errorHandler(err, req, res, _next) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
        ...(err.details ? { details: err.details } : {}),
      },
    });
  }

  // Malformed JSON payload
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: { code: 'INVALID_JSON', message: 'Request body must be valid JSON.' },
    });
  }

  // Payload too large
  if (err?.type === 'entity.too.large') {
    return res.status(413).json({
      error: { code: 'PAYLOAD_TOO_LARGE', message: 'Request payload exceeds 16KB limit.' },
    });
  }

  // PostgreSQL error codes
  if (err?.code === '22P02') {
    return res.status(400).json({
      error: { code: 'INVALID_INPUT_SYNTAX', message: 'Invalid input syntax for identifier.' },
    });
  }
  if (err?.code === '23514') {
    return res.status(409).json({
      error: { code: 'STOCK_CONSTRAINT_VIOLATION', message: 'Insufficient available stock.' },
    });
  }
  if (err?.code === '40001') {
    return res.status(409).json({
      error: { code: 'SERIALIZATION_CONFLICT', message: 'Concurrent conflict; please retry.' },
    });
  }

  console.error(
    JSON.stringify({
      level: 'error',
      requestId: req.requestId,
      method: req.method,
      path: req.originalUrl,
      message: err?.message || 'Unhandled error',
      pgCode: err?.code,
    })
  );

  return res.status(500).json({
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected error occurred.',
    },
  });
}
