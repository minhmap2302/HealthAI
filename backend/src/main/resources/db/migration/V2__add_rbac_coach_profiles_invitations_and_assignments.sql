ALTER TABLE users ADD COLUMN role ENUM('ADMIN', 'COACH', 'CLIENT') NOT NULL DEFAULT 'CLIENT';
ALTER TABLE users ADD COLUMN display_name VARCHAR(120) NULL;
ALTER TABLE users ADD COLUMN must_change_password BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE users MODIFY COLUMN account_status ENUM('ACTIVE', 'INVITED', 'SUSPENDED', 'DELETION_PENDING', 'DELETED') NOT NULL DEFAULT 'ACTIVE';

CREATE TABLE coach_profiles (
    user_id BIGINT NOT NULL,
    professional_category ENUM('PERSONAL_TRAINER', 'FITNESS_COACH', 'NUTRITION_PROFESSIONAL') NOT NULL,
    bio VARCHAR(500) NULL,
    non_medical_scope_acknowledged BOOLEAN NOT NULL DEFAULT FALSE,
    acknowledged_at TIMESTAMP NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id),
    CONSTRAINT fk_coach_profiles_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE coach_invitations (
    id BIGINT NOT NULL AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    token_hash CHAR(64) NOT NULL,
    invited_by_admin_id BIGINT NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    used_at TIMESTAMP NULL,
    revoked_at TIMESTAMP NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_coach_invitations_token_hash (token_hash),
    KEY idx_coach_invitations_user (user_id),
    CONSTRAINT fk_coach_invitations_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT fk_coach_invitations_admin FOREIGN KEY (invited_by_admin_id) REFERENCES users (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE coach_assignments (
    id BIGINT NOT NULL AUTO_INCREMENT,
    coach_id BIGINT NOT NULL,
    client_id BIGINT NOT NULL,
    assigned_by_admin_id BIGINT NOT NULL,
    status ENUM('PROPOSED', 'ACTIVE', 'DECLINED', 'ENDED') NOT NULL,
    proposed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    activated_at TIMESTAMP NULL,
    ended_at TIMESTAMP NULL,
    end_reason VARCHAR(120) NULL,
    active_client_id BIGINT GENERATED ALWAYS AS (CASE WHEN status = 'ACTIVE' THEN client_id ELSE NULL END) /*!80000 STORED */,
    PRIMARY KEY (id),
    UNIQUE KEY uk_one_active_coach_per_client (active_client_id),
    KEY idx_coach_status (coach_id, status),
    KEY idx_client_status (client_id, status),
    CONSTRAINT fk_coach_assignments_coach FOREIGN KEY (coach_id) REFERENCES users (id),
    CONSTRAINT fk_coach_assignments_client FOREIGN KEY (client_id) REFERENCES users (id),
    CONSTRAINT fk_coach_assignments_admin FOREIGN KEY (assigned_by_admin_id) REFERENCES users (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

ALTER TABLE consent_records MODIFY COLUMN purpose ENUM('CORE_SERVICE', 'AI_VISION', 'AI_ASSISTANT', 'COACH_DATA_SHARING') NOT NULL;
ALTER TABLE consent_records ADD COLUMN assignment_id BIGINT NULL;
ALTER TABLE consent_records ADD CONSTRAINT fk_consent_records_assignment FOREIGN KEY (assignment_id) REFERENCES coach_assignments (id) ON DELETE SET NULL;

CREATE INDEX idx_consent_records_user_purpose_assignment_time
    ON consent_records (user_id, purpose, assignment_id, recorded_at);

CREATE TABLE audit_logs (
    id BIGINT NOT NULL AUTO_INCREMENT,
    actor_user_id BIGINT NULL,
    actor_role VARCHAR(16) NULL,
    action VARCHAR(64) NOT NULL,
    target_type VARCHAR(64) NULL,
    target_id VARCHAR(64) NULL,
    request_id VARCHAR(64) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_audit_logs_action_time (action, created_at),
    KEY idx_audit_logs_actor_time (actor_user_id, created_at),
    CONSTRAINT fk_audit_logs_actor FOREIGN KEY (actor_user_id) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
