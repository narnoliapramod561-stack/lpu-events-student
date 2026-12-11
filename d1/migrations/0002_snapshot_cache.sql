CREATE TABLE IF NOT EXISTS snapshot_cache (
  cache_key TEXT PRIMARY KEY,
  payload TEXT NOT NULL,
  revision TEXT,
  updated_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS snapshot_cache_updated_at_idx
  ON snapshot_cache (updated_at DESC);
