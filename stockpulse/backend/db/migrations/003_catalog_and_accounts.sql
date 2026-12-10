-- 003_catalog_and_accounts.sql: Add product categories/images and demo user accounts
ALTER TABLE products
  ADD COLUMN IF NOT EXISTS category  TEXT NOT NULL DEFAULT 'Accessories & Power',
  ADD COLUMN IF NOT EXISTS image_url TEXT NOT NULL DEFAULT '';

CREATE TABLE IF NOT EXISTS users (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email      TEXT NOT NULL UNIQUE,
  name       TEXT NOT NULL,
  role       TEXT NOT NULL CHECK (role IN ('buyer', 'admin')),
  password   TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
