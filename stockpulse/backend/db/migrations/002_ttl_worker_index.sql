-- 002_ttl_worker_index.sql (Day 7 · F6: Composite index for self-healing TTL worker)
-- Column order (status, expires_at): equality predicate on status first, range predicate on expires_at second.

CREATE INDEX IF NOT EXISTS idx_reservations_status_expires_at
  ON reservations (status, expires_at);
