-- Day 11 · Isolation-Level Lab (run side-by-side in two psql sessions: Session A & Session B)
-- Connect: psql postgres://stockpulse:stockpulse@localhost:5432/stockpulse

-- ============================================================================
-- LAB 1: Dirty Read (PostgreSQL refuses dirty reads even at READ UNCOMMITTED)
-- ============================================================================
-- [Session A]
-- BEGIN TRANSACTION ISOLATION LEVEL READ UNCOMMITTED;
-- UPDATE products SET available_stock = 0 WHERE sku = 'SP-KB-001';
-- (do NOT commit yet)

-- [Session B]
-- BEGIN TRANSACTION ISOLATION LEVEL READ UNCOMMITTED;
-- SELECT sku, available_stock FROM products WHERE sku = 'SP-KB-001';
-- -> Still sees the committed value (e.g., 50). Postgres treats READ UNCOMMITTED as READ COMMITTED.
-- COMMIT;

-- [Session A]
-- ROLLBACK;

-- ============================================================================
-- LAB 2: Non-Repeatable Read (happens in READ COMMITTED, prevented in REPEATABLE READ)
-- ============================================================================
-- [Session A]
-- BEGIN TRANSACTION ISOLATION LEVEL READ COMMITTED;
-- SELECT available_stock FROM products WHERE sku = 'SP-KB-001'; -- sees 50

-- [Session B]
-- BEGIN;
-- UPDATE products SET available_stock = available_stock - 1 WHERE sku = 'SP-KB-001';
-- COMMIT;

-- [Session A]
-- SELECT available_stock FROM products WHERE sku = 'SP-KB-001'; -- now sees 49!
-- COMMIT;
-- Repeat with ISOLATION LEVEL REPEATABLE READ -> Session A continues to see 50.

-- ============================================================================
-- LAB 3: Write Skew (possible in REPEATABLE READ, prevented in SERIALIZABLE with 40001)
-- ============================================================================
-- Suppose business rule: sum(available_stock) across two paired SKUs must stay >= 10.
-- [Session A] BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ;
-- [Session B] BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ;
-- Both check sum >= 10, A decrements SKU-1, B decrements SKU-2 -> both COMMIT under REPEATABLE READ!
-- Repeat with ISOLATION LEVEL SERIALIZABLE -> second COMMIT fails with:
-- ERROR: could not serialize access due to read/write dependencies among transactions (SQLSTATE 40001).
