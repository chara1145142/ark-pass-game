-- Global counters needed by the pass draw layer.
-- Serial numbers are per card key, matching the client's "#0001" stamps.
CREATE TABLE IF NOT EXISTS pass_serials (
  card_key VARCHAR(64) NOT NULL,
  last_serial BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (card_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS pass_counters (
  name VARCHAR(32) NOT NULL,
  value BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO pass_counters (name, value) VALUES ('instance', 0);
INSERT IGNORE INTO schema_migrations (version) VALUES ('002_draw');
