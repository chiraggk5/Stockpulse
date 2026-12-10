# StockPulse Engineering Devlog (Days 1–14 · v1.0)

## Sprint 0 — Inception
- **Day 1**: Defined product vision, actors, v1.0 epic list, and Definition of Done in `docs/INCEPTION.md`. Set up Postgres 16 via `docker-compose.yml` and ADR template in `docs/adr/ADR-000-template.md`.

## Sprint 1 — Walking Skeleton
- **Day 2 (F1)**: Created normalized 3NF schema (`flash_sales`, `products`, `reservations`, `orders`) with `CHECK (available_stock >= 0)`, `reservation_status` enum, `TIMESTAMPTZ` columns, numbered migration runner (`backend/db/migrate.js`), and idempotent seed script (`backend/db/seed.js`).
- **Day 3 (F2)**: Built Express skeleton on a single shared `pg.Pool` (`backend/src/db/pool.js`) with `/health`, `GET /api/sales`, and `GET /api/sales/:saleId/products`.
- **Day 4 (F3)**: Implemented atomic `POST /api/reservations` using `BEGIN ... COMMIT` on a dedicated client with `SELECT ... FOR UPDATE` row-level locking and guaranteed `ROLLBACK` + `client.release()` in `finally`.
- **Day 5 (F4)**: Built React + Vite + Tailwind storefront with live stock bars, sold-out handling (`409 Conflict`), and reservation triggers.

## Sprint 2 — Correct Under Pressure
- **Day 6 (F5)**: Added `UNIQUE (idempotency_key)` enforcement and `Idempotency-Key` UUID generation on the client so network retries safely return the original hold (`200 OK`) instead of double-reserving.
- **Day 7 (F6)**: Implemented self-healing TTL worker (`backend/src/workers/ttlWorker.js`) with composite index `(status, expires_at)` (`002_ttl_worker_index.sql`) to expire stale holds and return stock atomically.
- **Day 8 (F7)**: Integrated Socket.io rooms (`sale:<saleId>`), emitting stock decrements and restocks strictly after `COMMIT`, with `serverTime` payloads to eliminate client clock skew.
- **Day 9 (F8, F9)**: Built 10-minute checkout modal (`HELD -> CONFIRMED` / `CANCELLED`) and "Simulate 50 Concurrent Buyers" stress-test panel using `Promise.allSettled`.

## Sprint 3 — Prove It & Harden
- **Day 10 (F10)**: Added Vitest concurrency integration suite (`backend/tests/concurrency.test.js`) proving 200 parallel reserves on 50 stock yield exactly 50 holds, duplicate keys yield 1 hold, and expired holds restore stock.
- **Day 11 (F11)**: Added reproducible two-session `psql` isolation lab (`backend/scripts/isolation-lab.sql`), `40001` serialization retry helper, and `docs/adr/ADR-001-for-update-read-committed.md`.
- **Day 12 (F12)**: Completed hardening pass: strict UUID/payload validation, centralized PostgreSQL error mapping, `helmet` + CORS + 16 KB body limit, `/health/pool` leak telemetry, and graceful `SIGTERM`/`SIGINT` shutdown.
- **Day 13 (F13)**: Added k6 (`loadtest/reserve-loadtest.js`) and autocannon (`loadtest/autocannon-bench.js`) load tests plus `EXPLAIN (ANALYZE, BUFFERS)` verification queries.

## Release v1.0
- **Day 14**: Finalized `README.md` with architecture diagram, API docs, and v1.0 release checklist.
