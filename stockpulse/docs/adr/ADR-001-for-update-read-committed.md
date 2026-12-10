# ADR-001: Why `SELECT ... FOR UPDATE` at `READ COMMITTED`

- **Status**: Accepted
- **Date**: Day 11 (Sprint 3)

## Context
During a flash sale, hundreds of concurrent buyers attempt to reserve the same product row simultaneously. Without proper concurrency control, two transactions can read `available_stock = 1`, both see sufficient inventory, and both decrement—causing a **lost update** and overselling.

PostgreSQL offers three distinct isolation levels (`READ COMMITTED`, `REPEATABLE READ`, and `SERIALIZABLE`) plus explicit row-level locking (`SELECT ... FOR UPDATE`).

## Anomaly Matrix (PostgreSQL MVCC)
| Isolation Level | Dirty Read | Non-Repeatable Read | Phantom Read | Serialization Anomaly (Write Skew) |
|-----------------|------------|---------------------|--------------|------------------------------------|
| `READ COMMITTED` (default) | Impossible | Possible | Possible | Possible |
| `REPEATABLE READ` | Impossible | Impossible | Impossible (in PG) | Possible |
| `SERIALIZABLE` | Impossible | Impossible | Impossible | Impossible (aborts with `40001`) |

## Decision
Use PostgreSQL's default **`READ COMMITTED`** isolation level combined with **`SELECT ... FOR UPDATE`** on the target `products` row inside an explicit transaction (`BEGIN ... COMMIT`), backed by a database-level `CHECK (available_stock >= 0)` constraint.

## Why This Beats Alternatives for Single-Item Flash Sales
1. **No wasted abort/retry storms under hot-row contention**: Under `REPEATABLE READ` or `SERIALIZABLE`, concurrent writers to the same hot product row trigger `40001` (`serialization_failure`) errors, forcing application-level retries that amplify latency and tail p99 under flash-sale spikes.
2. **Serialized row access without table-wide blocking**: `SELECT ... FOR UPDATE` acquires a row-level exclusive lock on only the single `products` row. Waiting transactions block briefly until `COMMIT`/`ROLLBACK`, then re-read the freshly committed `available_stock` value (PostgreSQL's `EvalPlanQual` recheck at `READ COMMITTED`).
3. **Readers remain non-blocking**: Thanks to MVCC, `GET /api/sales/:saleId/products` reads a consistent snapshot without waiting on `FOR UPDATE` locks.

## Trade-offs & Mitigations
- **Hold time sensitivity**: Holding a row lock across network calls would starve other buyers. Therefore, Socket.io emissions and any external I/O happen strictly **after** `COMMIT`.
- **Multi-item deadlocks (deferred to v2.0 / Day 15)**: Locking multiple rows in inconsistent order can deadlock. Our TTL worker already restores product stock in deterministic `ORDER BY product_id` order.
- **Serialization retry readiness**: We also provide `withSerializableRetry()` in `backend/src/db/pool.js` for any future workflow that requires `SERIALIZABLE` isolation and retries SQLSTATE `40001`.
