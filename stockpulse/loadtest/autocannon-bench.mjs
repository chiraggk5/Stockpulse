// Day 13 · F13: Pure-Node concurrent load benchmark (zero external binary required)
// Usage: node loadtest/autocannon-bench.mjs [concurrency=150] [totalRequests=300]

import crypto from 'node:crypto';

const BASE_URL = process.env.BASE_URL || 'http://localhost:4000';
const PRODUCT_ID = process.env.PRODUCT_ID || '22222222-2222-4222-8222-222222222201';
const CONCURRENCY = Number(process.argv[2] || 150);
const TOTAL = Number(process.argv[3] || 300);

function percentile(sorted, p) {
  if (sorted.length === 0) return 0;
  const idx = Math.min(sorted.length - 1, Math.ceil((p / 100) * sorted.length) - 1);
  return sorted[idx];
}

async function run() {
  const latencies = [];
  const statuses = { 201: 0, 409: 0, other: 0 };
  let nextIdx = 0;

  const startedAt = performance.now();

  async function worker() {
    while (true) {
      const i = nextIdx++;
      if (i >= TOTAL) return;
      const t0 = performance.now();
      try {
        const res = await fetch(`${BASE_URL}/api/reservations`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Idempotency-Key': crypto.randomUUID(),
          },
          body: JSON.stringify({
            productId: PRODUCT_ID,
            userId: `bench-user-${i}`,
            quantity: 1,
          }),
        });
        const dt = performance.now() - t0;
        latencies.push(dt);
        if (res.status === 201) statuses[201]++;
        else if (res.status === 409) statuses[409]++;
        else statuses.other++;
      } catch {
        statuses.other++;
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  const elapsedSec = (performance.now() - startedAt) / 1000;
  latencies.sort((a, b) => a - b);

  console.log('=== StockPulse Load Test v1 ===');
  console.log(`Requests:    ${TOTAL} (concurrency=${CONCURRENCY})`);
  console.log(`Duration:    ${elapsedSec.toFixed(2)}s (${(TOTAL / elapsedSec).toFixed(1)} req/s)`);
  console.log(`Outcomes:    201 Held=${statuses[201]} | 409 SoldOut=${statuses[409]} | Errors=${statuses.other}`);
  console.log(`Latency ms:  p50=${percentile(latencies, 50).toFixed(1)} | p95=${percentile(latencies, 95).toFixed(1)} | p99=${percentile(latencies, 99).toFixed(1)}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
