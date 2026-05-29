-- MySQL schema for contact form submissions
-- Adjust database name and credentials in your .env or server config.

CREATE TABLE IF NOT EXISTS contact_messages (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

  name VARCHAR(80) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(120) NOT NULL,
  message TEXT NOT NULL,

  userAgent VARCHAR(512) NULL,
  ip VARCHAR(64) NULL,

  PRIMARY KEY (id),
  INDEX idx_createdAt (createdAt),
  INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

