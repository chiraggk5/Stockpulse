// Day 13 · F13: k6 Load Test v1 (100-200 virtual users hitting POST /api/reservations)
// Run: k6 run -e BASE_URL=http://localhost:4000 -e PRODUCT_ID=22222222-2222-4222-8222-222222222201 loadtest/reserve-loadtest.js

import http from 'k6/http';
import { check } from 'k6';
import { Counter } from 'k6/metrics';

const heldCounter = new Counter('reservations_held_201');
const soldOutCounter = new Counter('reservations_sold_out_409');
const unexpectedCounter = new Counter('reservations_unexpected_err');

export const options = {
  stages: [
    { duration: '10s', target: 100 },
    { duration: '20s', target: 200 },
    { duration: '10s', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<250', 'p(99)<500'],
    reservations_unexpected_err: ['count==0'],
  },
};

function uuidv4() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

const BASE_URL = __ENV.BASE_URL || 'http://localhost:4000';
const PRODUCT_ID = __ENV.PRODUCT_ID || '22222222-2222-4222-8222-222222222201';

export default function () {
  const payload = JSON.stringify({
    productId: PRODUCT_ID,
    userId: `k6-vu-${__VU}-${__ITER}`,
    quantity: 1,
  });

  const res = http.post(`${BASE_URL}/api/reservations`, payload, {
    headers: {
      'Content-Type': 'application/json',
      'Idempotency-Key': uuidv4(),
    },
  });

  if (res.status === 201) heldCounter.add(1);
  else if (res.status === 409) soldOutCounter.add(1);
  else unexpectedCounter.add(1);

  check(res, {
    'status is 201 or 409': (r) => r.status === 201 || r.status === 409,
  });
}
