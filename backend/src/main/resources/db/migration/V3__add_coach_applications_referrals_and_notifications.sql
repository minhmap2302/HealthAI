CREATE TABLE coach_applications (
    id BIGINT NOT NULL AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    status ENUM('PENDING_REVIEW', 'APPROVED', 'REJECTED') NOT NULL DEFAULT 'PENDING_REVIEW',
    professional_category ENUM('PERSONAL_TRAINER', 'FITNESS_COACH', 'NUTRITION_PROFESSIONAL') NOT NULL,
    bio VARCHAR(500) NULL,
    qualifications_summary VARCHAR(500) NOT NULL,
    non_medical_scope_acknowledged BOOLEAN NOT NULL DEFAULT FALSE,
    submitted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    reviewed_by_admin_id BIGINT NULL,
    reviewed_at TIMESTAMP NULL,
    review_note VARCHAR(300) NULL,
    rejection_reason VARCHAR(300) NULL,
    version BIGINT NOT NULL DEFAULT 0,
    pending_user_id BIGINT GENERATED ALWAYS AS (CASE WHEN status = 'PENDING_REVIEW' THEN user_id ELSE NULL END) /*!80000 STORED */,
    PRIMARY KEY (id),
    UNIQUE KEY uk_one_pending_application_per_user (pending_user_id),
    KEY idx_coach_apps_status_submitted (status, submitted_at),
    KEY idx_coach_apps_user_reviewed (user_id, status, reviewed_at),
    CONSTRAINT fk_coach_apps_user FOREIGN KEY (user_id) REFERENCES users (id),
    CONSTRAINT fk_coach_apps_reviewer FOREIGN KEY (reviewed_by_admin_id) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE coach_referral_invitations (
    id BIGINT NOT NULL AUTO_INCREMENT,
    coach_id BIGINT NOT NULL,
    token_hash CHAR(64) NOT NULL,
    code_hint VARCHAR(12) NOT NULL,
    note VARCHAR(160) NULL,
    status ENUM('ACTIVE', 'USED', 'REVOKED', 'EXPIRED') NOT NULL DEFAULT 'ACTIVE',
    expires_at TIMESTAMP NOT NULL,
    used_at TIMESTAMP NULL,
    used_by_client_id BIGINT NULL,
    revoked_at TIMESTAMP NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_coach_referrals_token_hash (token_hash),
    KEY idx_coach_referrals_coach_status (coach_id, status, created_at),
    KEY idx_coach_referrals_expires (status, expires_at),
    CONSTRAINT fk_coach_referrals_coach FOREIGN KEY (coach_id) REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT fk_coach_referrals_used_by FOREIGN KEY (used_by_client_id) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

ALTER TABLE coach_assignments MODIFY COLUMN assigned_by_admin_id BIGINT NULL;
ALTER TABLE coach_assignments ADD COLUMN assignment_source ENUM('ADMIN_PROPOSAL', 'COACH_REFERRAL') NOT NULL DEFAULT 'ADMIN_PROPOSAL';
ALTER TABLE coach_assignments ADD COLUMN referral_invitation_id BIGINT NULL;
ALTER TABLE coach_assignments ADD CONSTRAINT fk_coach_assignments_referral FOREIGN KEY (referral_invitation_id) REFERENCES coach_referral_invitations (id) ON DELETE SET NULL;
CREATE UNIQUE INDEX uk_coach_assignments_referral ON coach_assignments (referral_invitation_id);

CREATE TABLE notifications (
    id BIGINT NOT NULL AUTO_INCREMENT,
    recipient_user_id BIGINT NOT NULL,
    event_type VARCHAR(48) NOT NULL,
    reference_type VARCHAR(32) NULL,
    reference_id VARCHAR(64) NULL,
    dedup_key VARCHAR(128) NOT NULL,
    title_vi VARCHAR(160) NOT NULL,
    body_vi VARCHAR(300) NOT NULL,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    read_at TIMESTAMP NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_notif_dedup (recipient_user_id, dedup_key),
    KEY idx_notif_recipient_read_time (recipient_user_id, is_read, created_at),
    CONSTRAINT fk_notifications_recipient FOREIGN KEY (recipient_user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
