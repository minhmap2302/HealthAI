package vn.healthmate.api.referral;

import jakarta.persistence.LockModeType;
import java.time.Instant;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface CoachReferralInvitationRepository extends JpaRepository<CoachReferralInvitationEntity, Long> {

    Optional<CoachReferralInvitationEntity> findByTokenHash(String tokenHash);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT r FROM CoachReferralInvitationEntity r WHERE r.tokenHash = :tokenHash")
    Optional<CoachReferralInvitationEntity> findByTokenHashForUpdate(@Param("tokenHash") String tokenHash);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT r FROM CoachReferralInvitationEntity r WHERE r.id = :id")
    Optional<CoachReferralInvitationEntity> findByIdForUpdate(@Param("id") Long id);

    @Query("""
        SELECT COUNT(r) FROM CoachReferralInvitationEntity r
        WHERE r.coachId = :coachId
          AND r.status = 'ACTIVE'
          AND r.expiresAt > :now
          AND r.usedAt IS NULL
          AND r.revokedAt IS NULL
    """)
    long countCurrentlyActiveByCoachId(@Param("coachId") Long coachId, @Param("now") Instant now);

    @Query("""
        SELECT r FROM CoachReferralInvitationEntity r
        WHERE r.coachId = :coachId
          AND (:status IS NULL
               OR (:status = 'ACTIVE' AND r.status = 'ACTIVE' AND r.expiresAt > :now)
               OR (:status = 'EXPIRED' AND (r.status = 'EXPIRED' OR (r.status = 'ACTIVE' AND r.expiresAt <= :now)))
               OR (:status IN ('USED', 'REVOKED') AND r.status = :status))
        ORDER BY r.createdAt DESC, r.id DESC
    """)
    Page<CoachReferralInvitationEntity> findCoachReferrals(
        @Param("coachId") Long coachId,
        @Param("status") ReferralStatus status,
        @Param("now") Instant now,
        Pageable pageable
    );
}
