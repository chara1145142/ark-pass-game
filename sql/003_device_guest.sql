-- Device-bound single guest save per browser device.
-- Guest sessions are pinned to the device hash; registered-account sessions are
-- intentionally not restricted so the same account can stay open in several
-- pages/devices at once.

ALTER TABLE sessions
  ADD COLUMN IF NOT EXISTS device_hash CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NULL AFTER account_id;

CREATE TABLE IF NOT EXISTS guest_devices (
  device_hash CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  player_id CHAR(13) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_seen_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (device_hash),
  UNIQUE KEY uniq_guest_devices_player (player_id),
  CONSTRAINT fk_guest_devices_player FOREIGN KEY (player_id) REFERENCES players (player_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO schema_migrations (version) VALUES ('003_device_guest');
