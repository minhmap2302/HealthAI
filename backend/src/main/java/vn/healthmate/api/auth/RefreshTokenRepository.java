package vn.healthmate.api.auth;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface RefreshTokenRepository extends JpaRepository<RefreshTokenEntity, Long> {

    Optional<RefreshTokenEntity> findByTokenHash(String tokenHash);

    List<RefreshTokenEntity> findByTokenFamilyId(String tokenFamilyId);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
        UPDATE RefreshTokenEntity r
        SET r.rotatedAt = :now, r.replacedByTokenId = :newId
        WHERE r.id = :oldId
          AND r.rotatedAt IS NULL
          AND r.revokedAt IS NULL
          AND r.expiresAt > :now
    """)
    int markRotatedIfActive(
        @Param("oldId") Long oldId,
        @Param("newId") Long newId,
        @Param("now") Instant now
    );

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
        UPDATE RefreshTokenEntity r
        SET r.revokedAt = :now
        WHERE r.tokenFamilyId = :familyId
          AND r.revokedAt IS NULL
    """)
    int revokeFamily(@Param("familyId") String familyId, @Param("now") Instant now);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
        UPDATE RefreshTokenEntity r
        SET r.revokedAt = :now
        WHERE r.userId = :userId
          AND r.revokedAt IS NULL
    """)
    int revokeAllForUser(@Param("userId") Long userId, @Param("now") Instant now);
}
