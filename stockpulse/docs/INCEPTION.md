# StockPulse — Sprint 0 Inception (Day 1)

## Product Vision
StockPulse is a flash-sale inventory reservation engine that lets buyers lock limited-stock items for 10 minutes with **zero overselling**, **idempotent retries**, and **self-healing stock recovery** over real-time WebSockets.

## Actors
1. **Buyer**: Browses live flash-sale inventory, reserves an item (10-minute hold), confirms checkout, or cancels the hold.
2. **TTL Expiry Worker**: Background process that reclaims expired `HELD` reservations and returns stock to the pool.
3. **System Operator / Engineer**: Runs migrations, monitors connection pool health, executes concurrency and load tests.

## v1.0 Epics (Days 1–14)
| ID | Epic | Priority | Sprint |
|----|------|----------|--------|
| F1 | Schema, constraints, and numbered SQL migrations | Must | S1 |
| F2 | Product listing API on `pg.Pool` | Must | S1 |
| F3 | Single-item reserve with `SELECT ... FOR UPDATE` | Must | S1 |
| F4 | Storefront grid and live stock bars | Must | S1 |
| F5 | Idempotent reserve via `UNIQUE idempotency_key` | Must | S2 |
| F6 | Self-healing TTL worker + composite index `(status, expires_at)` | Must | S2 |
| F7 | Live stock and restock broadcasts over Socket.io (post-COMMIT) | Must | S2 |
| F8 | 10-minute checkout modal with server-time clock-skew correction | Must | S2 |
| F9 | "Simulate 50 Concurrent Buyers" interactive stress test | Should | S2 |
| F10 | Concurrency integration tests against real Postgres | Must | S3 |
| F11 | Isolation-level lab + ADR (`FOR UPDATE` at `READ COMMITTED`) | Should | S3 |
| F12 | Hardening pass (validation, error handler, pool monitor, SIGTERM) | Must | S3 |
| F13 | Load test v1 (k6 / autocannon) + `EXPLAIN ANALYZE` | Should | S3 |

## Definition of Done (DoD)
- Every SQL query uses parameterized placeholders (`$1`, `$2`, ...); zero string interpolation.
- Database invariants (`CHECK (available_stock >= 0)`, `UNIQUE (idempotency_key)`) are enforced in PostgreSQL, not only in Node.js.
- Dedicated transaction clients are always released in a `finally` block.
- WebSocket broadcasts happen strictly **after** `COMMIT`.
- Feature passes automated integration tests against a real PostgreSQL 16 instance.
- `DEVLOG.md` updated and branch merged cleanly into `main`.

## Workflow Rules
- Personal Scrumban board with **WIP limit = 2**.
- Branch-per-story naming: `feat/f3-pessimistic-reserve`, `fix/...`, `docs/...`.
