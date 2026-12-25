-- SQLite schema for the single-file account/save database.
-- All account, session, guest-device and player-save data lives in this file.

CREATE TABLE IF NOT EXISTS accounts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL COLLATE NOCASE UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS players (
  player_id TEXT NOT NULL PRIMARY KEY,
  account_id INTEGER NULL UNIQUE REFERENCES accounts(id) ON DELETE SET NULL,
  state_json TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT NOT NULL PRIMARY KEY,
  player_id TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE,
  account_id INTEGER NULL REFERENCES accounts(id) ON DELETE SET NULL,
  device_hash TEXT NULL,
  expires_at INTEGER NOT NULL,
  last_seen INTEGER NOT NULL,
  ip TEXT NULL,
  user_agent TEXT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_sessions_player ON sessions(player_id);
CREATE INDEX IF NOT EXISTS idx_sessions_expires ON sessions(expires_at);

CREATE TABLE IF NOT EXISTS guest_devices (
  device_hash TEXT NOT NULL PRIMARY KEY,
  player_id TEXT NOT NULL UNIQUE REFERENCES players(player_id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_seen_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS recovery_codes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  account_id INTEGER NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  code_hash TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  used_at INTEGER NULL,
  created_by TEXT NOT NULL DEFAULT 'admin-cli',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_recovery_account ON recovery_codes(account_id, used_at);
CREATE INDEX IF NOT EXISTS idx_recovery_expires ON recovery_codes(expires_at);

CREATE TABLE IF NOT EXISTS idempotency (
  player_id TEXT NOT NULL,
  request_id TEXT NOT NULL,
  action TEXT NOT NULL,
  request_hash TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'done',
  response_json TEXT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (player_id, request_id)
);

CREATE TABLE IF NOT EXISTS pass_serials (
  card_key TEXT NOT NULL PRIMARY KEY,
  last_serial INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS pass_counters (
  name TEXT NOT NULL PRIMARY KEY,
  value INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS schema_migrations (
  version TEXT NOT NULL PRIMARY KEY,
  applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO pass_counters (name, value) VALUES ('instance', 0);
INSERT OR IGNORE INTO schema_migrations (version) VALUES ('001_init');
INSERT OR IGNORE INTO schema_migrations (version) VALUES ('002_draw');
INSERT OR IGNORE INTO schema_migrations (version) VALUES ('003_device_guest');
INSERT OR IGNORE INTO schema_migrations (version) VALUES ('004_sqlite');
