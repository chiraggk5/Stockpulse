-- Day 7 & Day 13 · EXPLAIN (ANALYZE, BUFFERS) verification queries
-- Run with: psql $DATABASE_URL -f backend/scripts/explain-queries.sql

-- 1. Hot reservation row lock query (uses PRIMARY KEY index)
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, sale_id, name, price_cents, available_stock, total_stock
FROM products
WHERE id = '22222222-2222-4222-8222-222222222201'
FOR UPDATE;

-- 2. TTL worker expiry scan (uses composite index idx_reservations_status_expires_at)
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, product_id, sale_id, quantity
FROM reservations
WHERE status = 'HELD' AND expires_at <= NOW()
ORDER BY expires_at ASC
LIMIT 100
FOR UPDATE SKIP LOCKED;

-- 3. Storefront product listing query (uses idx_products_sale_id)
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, sale_id, sku, name, description, price_cents, total_stock, available_stock
FROM products
WHERE sale_id = '11111111-1111-4111-8111-111111111111'
ORDER BY created_at ASC;
