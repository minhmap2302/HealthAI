package vn.healthmate.api.auth;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "healthmate.security")
public class AuthProperties {

    private final Jwt jwt = new Jwt();
    private final Cookie cookie = new Cookie();
    private final RateLimit rateLimit = new RateLimit();
    private final AdminBootstrap adminBootstrap = new AdminBootstrap();
    private final Invitation invitation = new Invitation();

    public Jwt getJwt() { return jwt; }
    public Cookie getCookie() { return cookie; }
    public RateLimit getRateLimit() { return rateLimit; }
    public AdminBootstrap getAdminBootstrap() { return adminBootstrap; }
    public Invitation getInvitation() { return invitation; }

    public static class Jwt {
        private String secret = "";
        private String issuer = "healthmate-api";
        private String audience = "healthmate-web";
        private long accessTtlSeconds = 900;
        private long refreshTtlDays = 14;

        public String getSecret() { return secret; }
        public void setSecret(String secret) { this.secret = secret; }
        public String getIssuer() { return issuer; }
        public void setIssuer(String issuer) { this.issuer = issuer; }
        public String getAudience() { return audience; }
        public void setAudience(String audience) { this.audience = audience; }
        public long getAccessTtlSeconds() { return accessTtlSeconds; }
        public void setAccessTtlSeconds(long accessTtlSeconds) { this.accessTtlSeconds = accessTtlSeconds; }
        public long getRefreshTtlDays() { return refreshTtlDays; }
        public void setRefreshTtlDays(long refreshTtlDays) { this.refreshTtlDays = refreshTtlDays; }
    }

    public static class Cookie {
        private String name = "hm_refresh_token";
        private boolean secure = false;
        private String sameSite = "Lax";
        private String path = "/api/v1/auth";

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public boolean isSecure() { return secure; }
        public void setSecure(boolean secure) { this.secure = secure; }
        public String getSameSite() { return sameSite; }
        public void setSameSite(String sameSite) { this.sameSite = sameSite; }
        public String getPath() { return path; }
        public void setPath(String path) { this.path = path; }
    }

    public static class RateLimit {
        private int maxFailedAttempts = 5;
        private long windowSeconds = 900;

        public int getMaxFailedAttempts() { return maxFailedAttempts; }
        public void setMaxFailedAttempts(int maxFailedAttempts) { this.maxFailedAttempts = maxFailedAttempts; }
        public long getWindowSeconds() { return windowSeconds; }
        public void setWindowSeconds(long windowSeconds) { this.windowSeconds = windowSeconds; }
    }

    public static class AdminBootstrap {
        private String email = "";
        private String password = "";
        private String passwordHash = "";
        private String displayName = "System Administrator";
        private String birthDate = "1990-01-01";

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
        public String getPasswordHash() { return passwordHash; }
        public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }
        public String getDisplayName() { return displayName; }
        public void setDisplayName(String displayName) { this.displayName = displayName; }
        public String getBirthDate() { return birthDate; }
        public void setBirthDate(String birthDate) { this.birthDate = birthDate; }
    }

    public static class Invitation {
        private long ttlHours = 24;

        public long getTtlHours() { return ttlHours; }
        public void setTtlHours(long ttlHours) { this.ttlHours = ttlHours; }
    }
}
