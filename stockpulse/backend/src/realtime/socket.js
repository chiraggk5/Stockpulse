import { Server } from 'socket.io';
import { env } from '../config/env.js';

let ioInstance = null;

export function saleRoom(saleId) {
  return `sale:${saleId}`;
}

export function initSocketServer(httpServer) {
  ioInstance = new Server(httpServer, {
    cors: {
      origin: env.corsOrigin.split(',').map((s) => s.trim()),
      methods: ['GET', 'POST'],
    },
  });

  ioInstance.on('connection', (socket) => {
    socket.on('sale:join', (saleId) => {
      if (typeof saleId === 'string' && saleId.length > 0) {
        socket.join(saleRoom(saleId));
        socket.emit('server:time', { serverTime: new Date().toISOString() });
      }
    });

    socket.on('sale:leave', (saleId) => {
      if (typeof saleId === 'string' && saleId.length > 0) {
        socket.leave(saleRoom(saleId));
      }
    });
  });

  return ioInstance;
}

export function emitStockUpdate(saleId, product) {
  if (!ioInstance) return;
  ioInstance.to(saleRoom(saleId)).emit('stock:updated', {
    productId: product.id,
    saleId,
    availableStock: product.available_stock,
    totalStock: product.total_stock,
    serverTime: new Date().toISOString(),
  });
}

export function emitStockRestocked(saleId, updates) {
  if (!ioInstance || updates.length === 0) return;
  ioInstance.to(saleRoom(saleId)).emit('stock:restocked', {
    saleId,
    updates,
    serverTime: new Date().toISOString(),
  });
}

export async function closeSocketServer() {
  if (!ioInstance) return;
  await new Promise((resolve) => ioInstance.close(() => resolve()));
  ioInstance = null;
}
