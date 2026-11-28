-- Optional portal-side tables. These do not automatically create MTA inventory items.
-- Connect these to your gamemode only after confirming its inventory API/schema.
CREATE TABLE IF NOT EXISTS darkcity_web_links (
  firebase_uid VARCHAR(128) PRIMARY KEY,
  mta_account_id INT NOT NULL UNIQUE,
  linked_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS darkcity_web_audit (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  firebase_uid VARCHAR(128) NOT NULL,
  action VARCHAR(40) NOT NULL,
  character_id INT NULL,
  details JSON NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_uid_created (firebase_uid, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
