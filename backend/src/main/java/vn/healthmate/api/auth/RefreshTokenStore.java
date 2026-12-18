package vn.healthmate.api.auth;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Duration;
import java.time.Instant;
import java.util.Base64;
import java.util.HexFormat;
import java.util.Optional;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

@Service
public class RefreshTokenStore {

    private static final SecureRandom SECURE_RANDOM = new SecureRandom();

    private final RefreshTokenRepository refreshTokenRepository;
    private final AuthSecurityEventRepository securityEventRepository;

    public RefreshTokenStore(
        RefreshTokenRepository refreshTokenRepository,
        AuthSecurityEventRepository securityEventRepository
    ) {
        this.refreshTokenRepository = refreshTokenRepository;
        this.securityEventRepository = securityEventRepository;
    }

    public record IssuedRefreshToken(String rawToken, String tokenFamilyId, Long tokenId, Instant expiresAt) {}

    public enum RotationStatus {
        SUCCESS,
        NOT_FOUND,
        EXPIRED,
        REUSE_OR_CONFLICT
    }

    public record RotationResult(
        RotationStatus status,
        Long userId,
        String tokenFamilyId,
        String newRawToken
    ) {}

    @Transactional
    public IssuedRefreshToken issueNewFamily(Long userId, Instant now, long refreshTtlDays) {
        String familyId = UUID.randomUUID().toString();
        String rawToken = generateRawToken();
        Instant expiresAt = now.plus(Duration.ofDays(refreshTtlDays));

        RefreshTokenEntity entity = new RefreshTokenEntity();
        entity.setUserId(userId);
        entity.setTokenFamilyId(familyId);
        entity.setTokenHash(sha256Hex(rawToken));
        entity.setExpiresAt(expiresAt);
        entity.setCreatedAt(now);
        RefreshTokenEntity saved = refreshTokenRepository.save(entity);
        return new IssuedRefreshToken(rawToken, familyId, saved.getId(), expiresAt);
    }

    @Transactional
    public RotationResult rotateAtomically(String rawToken, Instant now, long refreshTtlDays) {
        if (rawToken == null || rawToken.isBlank()) {
            return new RotationResult(RotationStatus.NOT_FOUND, null, null, null);
        }
        String hash = sha256Hex(rawToken);
        Optional<RefreshTokenEntity> opt = refreshTokenRepository.findByTokenHash(hash);
        if (opt.isEmpty()) {
            return new RotationResult(RotationStatus.NOT_FOUND, null, null, null);
        }
        RefreshTokenEntity existing = opt.get();
        if (existing.getRotatedAt() != null || existing.getRevokedAt() != null) {
            return new RotationResult(
                RotationStatus.REUSE_OR_CONFLICT,
                existing.getUserId(),
                existing.getTokenFamilyId(),
                null
            );
        }
        if (!existing.getExpiresAt().isAfter(now)) {
            return new RotationResult(
                RotationStatus.EXPIRED,
                existing.getUserId(),
                existing.getTokenFamilyId(),
                null
            );
        }

        String newRawToken = generateRawToken();
        RefreshTokenEntity successor = new RefreshTokenEntity();
        successor.setUserId(existing.getUserId());
        successor.setTokenFamilyId(existing.getTokenFamilyId());
        successor.setTokenHash(sha256Hex(newRawToken));
        successor.setExpiresAt(now.plus(Duration.ofDays(refreshTtlDays)));
        successor.setCreatedAt(now);
        RefreshTokenEntity savedSuccessor = refreshTokenRepository.saveAndFlush(successor);

        int updated = refreshTokenRepository.markRotatedIfActive(existing.getId(), savedSuccessor.getId(), now);
        if (updated == 1) {
            return new RotationResult(
                RotationStatus.SUCCESS,
                existing.getUserId(),
                existing.getTokenFamilyId(),
                newRawToken
            );
        }

        refreshTokenRepository.deleteById(savedSuccessor.getId());
        refreshTokenRepository.flush();
        return new RotationResult(
            RotationStatus.REUSE_OR_CONFLICT,
            existing.getUserId(),
            existing.getTokenFamilyId(),
            null
        );
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void revokeFamilyCommitted(String familyId, Long userId, String eventType, String requestId, Instant now) {
        if (familyId != null && !familyId.isBlank()) {
            refreshTokenRepository.revokeFamily(familyId, now);
        }
        AuthSecurityEventEntity event = new AuthSecurityEventEntity();
        event.setUserId(userId);
        event.setEventType(eventType);
        event.setTokenFamilyId(familyId);
        event.setRequestId(requestId);
        event.setCreatedAt(now);
        securityEventRepository.save(event);
    }

    @Transactional
    public void revokeByRawToken(String rawToken, String requestId, Instant now) {
        if (rawToken == null || rawToken.isBlank()) {
            return;
        }
        refreshTokenRepository.findByTokenHash(sha256Hex(rawToken)).ifPresent(token -> {
            refreshTokenRepository.revokeFamily(token.getTokenFamilyId(), now);
            AuthSecurityEventEntity event = new AuthSecurityEventEntity();
            event.setUserId(token.getUserId());
            event.setEventType("LOGOUT_FAMILY_REVOKED");
            event.setTokenFamilyId(token.getTokenFamilyId());
            event.setRequestId(requestId);
            event.setCreatedAt(now);
            securityEventRepository.save(event);
        });
    }

    public static String sha256Hex(String rawToken) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] digest = md.digest(rawToken.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(digest);
        } catch (NoSuchAlgorithmException ex) {
            throw new IllegalStateException("SHA-256 unavailable", ex);
        }
    }

    private static String generateRawToken() {
        byte[] bytes = new byte[32];
        SECURE_RANDOM.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }
}
