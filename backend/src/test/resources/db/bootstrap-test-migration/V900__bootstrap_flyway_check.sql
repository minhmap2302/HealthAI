-- Isolated test-only Flyway verification migration (ADJ-03).
-- Production V1-V6 migrations in classpath:db/migration remain untouched for HM-DEV-002.
CREATE TABLE bootstrap_flyway_probe (
    id BIGINT PRIMARY KEY,
    probe_label VARCHAR(64) NOT NULL
);
INSERT INTO bootstrap_flyway_probe (id, probe_label) VALUES (1, 'FLYWAY_TEST_VERIFIED');
