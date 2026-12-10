# StockPulse v1.0 — Flash-Sale Inventory Reservation Engine

Implementation of **Days 1–14 (Release v1.0: Correct)** from the StockPulse 21-Day Plan.

Built with **React + Vite + Tailwind**, **Node.js + Express + Socket.io**, and **PostgreSQL 16 via raw `pg.Pool`** (no ORM).

## Core Guarantees (v1.0)
1. **Zero Overselling**: Single-item reservations execute inside `BEGIN ... COMMIT` on a dedicated `pg.Pool` client using `SELECT ... FOR UPDATE` plus a database-level `CHECK (available_stock >= 0)` constraint.
2. **Idempotent Retries**: Clients send a per-intent UUID in `Idempotency-Key`, backed by `UNIQUE (idempotency_key)` in PostgreSQL so duplicate clicks or network retries return the original hold (`200 OK`) without double-decrementing stock.
3. **Self-Healing Stock**: A drift-safe TTL worker reclaims expired `HELD` reservations in batches using a composite index on `(status, expires_at)` and broadcasts restocks post-`COMMIT`.

## Architecture

```mermaid
flowchart LR
  UI["React + Vite Storefront"] -->|REST + Idempotency-Key| API["Express API"]
  UI <-->|Socket.io sale room| WS["Socket.io Server"]
  API -->|pg.Pool BEGIN / FOR UPDATE / COMMIT| PG[("PostgreSQL 16")]
  TTL["TTL Expiry Worker"] -->|Composite index scan + atomic restock| PG
  API -.->|Emit post-COMMIT| WS
  TTL -.->|Emit post-COMMIT| WS
```

## Quick Start

### 1. Start PostgreSQL 16
```bash
cp .env.example .env
docker compose up -d postgres
```

### 2. Install Dependencies, Migrate, and Seed
```bash
npm --prefix backend install
npm --prefix frontend install
npm run db:migrate
npm run db:seed
```

### 3. Run Backend & Frontend
```bash
# Terminal 1 (API + Socket.io + TTL worker on http://localhost:4000)
npm run dev:backend

# Terminal 2 (React storefront on http://localhost:5173)
npm run dev:frontend
```

## API Reference
| Method | Path | Purpose |
|--------|------|---------|
| `GET` | `/health` | DB ping, server time, and `pg.Pool` telemetry |
| `GET` | `/api/sales` | List active flash sales + `serverTime` |
| `GET` | `/api/sales/:saleId/products` | List products & live stock for a sale |
| `POST` | `/api/reservations` | Reserve stock (`Idempotency-Key` header required) |
| `GET` | `/api/reservations/:id` | Fetch reservation state |
| `POST` | `/api/reservations/:id/confirm` | Confirm hold (`HELD -> CONFIRMED`) & create order |
| `POST` | `/api/reservations/:id/cancel` | Cancel hold (`HELD -> CANCELLED`) & return stock |

## Verification & Release v1.0 Gate
- **Concurrency Integration Suite (Day 10)**:
  ```bash
  npm test
  ```
  Proves 200 parallel reserves on 50 stock produce exactly 50 holds, duplicate keys produce 1 hold, expired holds restore stock, and illegal state transitions fail with `409`.
- **Isolation-Level Lab & ADR (Day 11)**: See `backend/scripts/isolation-lab.sql` and `docs/adr/ADR-001-for-update-read-committed.md`.
- **Index Verification & Load Test v1 (Day 13)**:
  ```bash
  psql "$DATABASE_URL" -f backend/scripts/explain-queries.sql
  npm run loadtest:autocannon
  # or with k6:
  k6 run loadtest/reserve-loadtest.js
  ```
