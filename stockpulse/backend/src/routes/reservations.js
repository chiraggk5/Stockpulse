import { Router } from 'express';
import {
  createReservation,
  confirmReservation,
  cancelReservation,
  getReservation,
} from '../services/reservationService.js';
import { requireUuidParam, validateCreateReservation } from '../middleware/validate.js';

export const reservationsRouter = Router();

reservationsRouter.post('/', validateCreateReservation, async (req, res, next) => {
  try {
    const outcome = await createReservation(req.validated);
    const statusCode = outcome.idempotentReplay ? 200 : 201;
    res.status(statusCode).json({
      reservation: outcome.reservation,
      idempotentReplay: outcome.idempotentReplay,
      serverTime: outcome.serverTime,
    });
  } catch (err) {
    next(err);
  }
});

reservationsRouter.get('/:id', requireUuidParam('id'), async (req, res, next) => {
  try {
    const data = await getReservation(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
});

reservationsRouter.post('/:id/confirm', requireUuidParam('id'), async (req, res, next) => {
  try {
    const data = await confirmReservation(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
});

reservationsRouter.post('/:id/cancel', requireUuidParam('id'), async (req, res, next) => {
  try {
    const data = await cancelReservation(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
});
