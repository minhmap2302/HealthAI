package vn.healthmate.api.admin;

import java.time.Instant;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface CoachInvitationRepository extends JpaRepository<CoachInvitationEntity, Long> {

    Optional<CoachInvitationEntity> findByTokenHash(String tokenHash);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
        UPDATE CoachInvitationEntity ci
        SET ci.usedAt = :now
        WHERE ci.id = :id
          AND ci.usedAt IS NULL
          AND ci.revokedAt IS NULL
          AND ci.expiresAt > :now
    """)
    int markUsedIfValid(@Param("id") Long id, @Param("now") Instant now);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
        UPDATE CoachInvitationEntity ci
        SET ci.revokedAt = :now
        WHERE ci.userId = :userId
          AND ci.usedAt IS NULL
          AND ci.revokedAt IS NULL
    """)
    int revokePendingForUser(@Param("userId") Long userId, @Param("now") Instant now);
}
