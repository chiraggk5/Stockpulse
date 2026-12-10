import { AppError } from '../errors/AppError.js';

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isValidUuid(value) {
  return typeof value === 'string' && UUID_REGEX.test(value);
}

export function requireUuidParam(paramName) {
  return (req, _res, next) => {
    const val = req.params[paramName];
    if (!isValidUuid(val)) {
      return next(
        new AppError(400, 'INVALID_UUID', `Parameter '${paramName}' must be a valid UUID.`)
      );
    }
    return next();
  };
}

export function validateCreateReservation(req, _res, next) {
  const { productId, userId, quantity = 1 } = req.body ?? {};
  const idempotencyKey = req.get('Idempotency-Key') || req.body?.idempotencyKey;

  if (!isValidUuid(productId)) {
    return next(new AppError(400, 'INVALID_PRODUCT_ID', 'productId must be a valid UUID.'));
  }

  if (typeof userId !== 'string' || userId.trim().length < 1 || userId.length > 128) {
    return next(
      new AppError(400, 'INVALID_USER_ID', 'userId must be a non-empty string (max 128 chars).')
    );
  }

  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
    return next(
      new AppError(400, 'INVALID_QUANTITY', 'quantity must be an integer between 1 and 10.')
    );
  }

  if (!isValidUuid(idempotencyKey)) {
    return next(
      new AppError(
        400,
        'MISSING_IDEMPOTENCY_KEY',
        'A valid UUID Idempotency-Key header (or idempotencyKey body field) is required.'
      )
    );
  }

  req.validated = {
    productId,
    userId: userId.trim(),
    quantity,
    idempotencyKey,
  };
  return next();
}
