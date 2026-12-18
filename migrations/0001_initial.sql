CREATE TABLE IF NOT EXISTS quotes (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT NOT NULL DEFAULT '',
  material TEXT NOT NULL,
  quantity TEXT NOT NULL,
  pickup_location TEXT NOT NULL,
  language TEXT NOT NULL CHECK(language IN ('id','en')),
  service TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new',
  consent INTEGER NOT NULL CHECK(consent = 1)
);
CREATE INDEX IF NOT EXISTS quotes_created_at ON quotes(created_at);
CREATE TABLE IF NOT EXISTS daily_usage (
  day TEXT NOT NULL,
  category TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY(day, category)
);
