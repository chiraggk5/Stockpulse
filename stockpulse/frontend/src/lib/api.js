const API_BASE = import.meta.env.VITE_API_URL || '';

export function generateKey() {
  return crypto.randomUUID();
}

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data?.error?.message || `HTTP ${res.status}`);
    err.status = res.status;
    err.code = data?.error?.code;
    throw err;
  }
  return { status: res.status, data };
}

export const api = {
  login: (email, password) => request('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  listSales: () => request('/api/sales'),
  listProducts: (saleId) => request(`/api/sales/${saleId}/products`),
  reserve: ({ productId, userId, quantity = 1, idempotencyKey }) =>
    request('/api/reservations', {
      method: 'POST',
      headers: { 'Idempotency-Key': idempotencyKey || generateKey() },
      body: JSON.stringify({ productId, userId, quantity }),
    }),
  confirm: (id) => request(`/api/reservations/${id}/confirm`, { method: 'POST' }),
  cancel: (id) => request(`/api/reservations/${id}/cancel`, { method: 'POST' }),
  adminOverview: () => request('/api/admin/overview', { headers: { 'X-User-Role': 'admin' } }),
  adminRestock: (productId, delta = 10) =>
    request(`/api/admin/products/${productId}/restock`, {
      method: 'POST',
      headers: { 'X-User-Role': 'admin' },
      body: JSON.stringify({ delta }),
    }),
  adminSweepTtl: () => request('/api/admin/ttl/sweep', { method: 'POST', headers: { 'X-User-Role': 'admin' } }),
};
