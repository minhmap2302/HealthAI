package vn.healthmate.api.auth;

import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.MessageDigest;
import java.time.Clock;
import java.time.Instant;
import java.util.Base64;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.stereotype.Service;
import tools.jackson.databind.ObjectMapper;

@Service
public class JwtTokenService {

    private static final String HMAC_ALG = "HmacSHA256";
    private static final String HEADER_B64 = Base64.getUrlEncoder().withoutPadding()
        .encodeToString("{\"alg\":\"HS256\",\"typ\":\"JWT\"}".getBytes(StandardCharsets.UTF_8));

    private final byte[] secretBytes;
    private final String issuer;
    private final String audience;
    private final long accessTtlSeconds;
    private final Clock clock;
    private final ObjectMapper objectMapper;

    public JwtTokenService(AuthProperties props, Clock clock, ObjectMapper objectMapper) {
        String secret = props.getJwt().getSecret();
        if (secret == null || secret.getBytes(StandardCharsets.UTF_8).length < 32 || secret.contains("CHANGE_ME")) {
            throw new IllegalStateException("healthmate.security.jwt.secret must be at least 32 bytes and not a placeholder.");
        }
        this.secretBytes = secret.getBytes(StandardCharsets.UTF_8);
        this.issuer = props.getJwt().getIssuer();
        this.audience = props.getJwt().getAudience();
        this.accessTtlSeconds = props.getJwt().getAccessTtlSeconds();
        this.clock = clock;
        this.objectMapper = objectMapper;
    }

    public String issueAccessToken(Long userId, String email, Role role) {
        Instant now = clock.instant();
        Instant exp = now.plusSeconds(accessTtlSeconds);
        Map<String, Object> claims = new LinkedHashMap<>();
        claims.put("iss", issuer);
        claims.put("aud", audience);
        claims.put("sub", String.valueOf(userId));
        claims.put("email", email);
        claims.put("role", role.name());
        claims.put("typ", "access");
        claims.put("jti", UUID.randomUUID().toString());
        claims.put("iat", now.getEpochSecond());
        claims.put("exp", exp.getEpochSecond());
        try {
            byte[] payloadJson = objectMapper.writeValueAsBytes(claims);
            String payloadB64 = Base64.getUrlEncoder().withoutPadding().encodeToString(payloadJson);
            String signingInput = HEADER_B64 + "." + payloadB64;
            byte[] sig = hmacSha256(signingInput.getBytes(StandardCharsets.US_ASCII));
            String sigB64 = Base64.getUrlEncoder().withoutPadding().encodeToString(sig);
            return signingInput + "." + sigB64;
        } catch (Exception ex) {
            throw new IllegalStateException("Failed to sign JWT access token", ex);
        }
    }

    @SuppressWarnings("unchecked")
    public Optional<CurrentUserPrincipal> verifyAccessToken(String token) {
        if (token == null || token.isBlank()) {
            return Optional.empty();
        }
        String[] parts = token.split("\\.");
        if (parts.length != 3) {
            return Optional.empty();
        }
        if (!HEADER_B64.equals(parts[0])) {
            return Optional.empty();
        }
        try {
            String signingInput = parts[0] + "." + parts[1];
            byte[] expectedSig = hmacSha256(signingInput.getBytes(StandardCharsets.US_ASCII));
            byte[] actualSig = Base64.getUrlDecoder().decode(parts[2]);
            if (!MessageDigest.isEqual(expectedSig, actualSig)) {
                return Optional.empty();
            }
            byte[] payloadBytes = Base64.getUrlDecoder().decode(parts[1]);
            Map<String, Object> claims = objectMapper.readValue(payloadBytes, Map.class);
            if (!issuer.equals(claims.get("iss")) || !audience.equals(claims.get("aud"))) {
                return Optional.empty();
            }
            if (!"access".equals(claims.get("typ"))) {
                return Optional.empty();
            }
            Object expObj = claims.get("exp");
            if (!(expObj instanceof Number expNum)) {
                return Optional.empty();
            }
            long nowEpoch = clock.instant().getEpochSecond();
            if (expNum.longValue() <= nowEpoch) {
                return Optional.empty();
            }
            String sub = String.valueOf(claims.get("sub"));
            String email = String.valueOf(claims.get("email"));
            String role = String.valueOf(claims.get("role"));
            Long userId = Long.parseLong(sub);
            return Optional.of(new CurrentUserPrincipal(userId, email, role));
        } catch (Exception ex) {
            return Optional.empty();
        }
    }

    public long getAccessTtlSeconds() {
        return accessTtlSeconds;
    }

    private byte[] hmacSha256(byte[] data) throws GeneralSecurityException {
        Mac mac = Mac.getInstance(HMAC_ALG);
        mac.init(new SecretKeySpec(secretBytes, HMAC_ALG));
        return mac.doFinal(data);
    }
}
