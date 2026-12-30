package vn.healthmate.api.assignment;

import java.time.Instant;

/**
 * Immutable authorization grant returned by {@link CoachAccessPolicy} after verifying
 * active Coach role, active Client status, active assignment, and active assignment-scoped
 * COACH_DATA_SHARING consent. Downstream UFT-03+ queries must restrict historical data
 * strictly to {@code timestamp >= activatedAt}.
 */
public record CoachAccessGrant(
    Long assignmentId,
    Long coachUserId,
    Long clientUserId,
    String clientDisplayName,
    Instant activatedAt,
    String consentPolicyVersion,
    Instant consentGrantedAt
) {}
