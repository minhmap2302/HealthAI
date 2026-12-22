package vn.healthmate.api.auth;

import java.nio.charset.StandardCharsets;
import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.time.Period;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import vn.healthmate.api.auth.AuthDtos.AuthResponse;
import vn.healthmate.api.auth.AuthDtos.ConsentSummary;
import vn.healthmate.api.auth.AuthDtos.LoginRequest;
import vn.healthmate.api.auth.AuthDtos.RegisterRequest;
import vn.healthmate.api.auth.AuthDtos.UserSummary;
import vn.healthmate.api.auth.RefreshTokenStore.IssuedRefreshToken;
import vn.healthmate.api.auth.RefreshTokenStore.RotationResult;
import vn.healthmate.api.auth.RefreshTokenStore.RotationStatus;
import vn.healthmate.api.eligibility.AgeEligibilityPolicy;

@Service
public class AuthService {

    private static final Logger log = LoggerFactory.getLogger(AuthService.class);
    private static final String DEFAULT_POLICY_VERSION = "v1.0";

    private final UserRepository userRepository;
    private final ConsentRecordRepository consentRecordRepository;
    private final RefreshTokenStore refreshTokenStore;
    private final JwtTokenService jwtTokenService;
    private final PasswordEncoder passwordEncoder;
    private final LoginRateLimiter loginRateLimiter;
    private final AuthProperties authProperties;
    private final AgeEligibilityPolicy ageEligibilityPolicy;
    private final Clock clock;
    private final String dummyHash;

    public AuthService(
        UserRepository userRepository,
        ConsentRecordRepository consentRecordRepository,
        RefreshTokenStore refreshTokenStore,
        JwtTokenService jwtTokenService,
        PasswordEncoder passwordEncoder,
        LoginRateLimiter loginRateLimiter,
        AuthProperties authProperties,
        AgeEligibilityPolicy ageEligibilityPolicy,
        Clock clock
    ) {
        this.userRepository = userRepository;
        this.consentRecordRepository = consentRecordRepository;
        this.refreshTokenStore = refreshTokenStore;
        this.jwtTokenService = jwtTokenService;
        this.passwordEncoder = passwordEncoder;
        this.loginRateLimiter = loginRateLimiter;
        this.authProperties = authProperties;
        this.ageEligibilityPolicy = ageEligibilityPolicy;
        this.clock = clock;
        this.dummyHash = passwordEncoder.encode("dummy-constant-time-check-only");
    }

    public record AuthSessionResult(AuthResponse response, String refreshTokenRaw) {}

    @Transactional
    public AuthSessionResult register(RegisterRequest req) {
        validatePasswordByteLength(req.password());
        String normalizedEmail = normalizeEmail(req.email());
        LocalDate today = LocalDate.now(clock);
        Instant now = clock.instant();

        if (!Boolean.TRUE.equals(req.ageConfirmed18Plus())
            || req.birthDate().isAfter(today)
            || Period.between(req.birthDate(), today).getYears() < 18) {
            throw new AuthException(
                HttpStatus.UNPROCESSABLE_CONTENT,
                "AGE_ELIGIBILITY_UNDER_18",
                "Phiên bản V1 chỉ dành cho người trưởng thành từ đủ 18 tuổi trở lên.",
                Map.of("birthDate", "Người dùng phải từ đủ 18 tuổi trở lên.")
            );
        }

        if (!Boolean.TRUE.equals(req.coreConsentGranted())) {
            throw new AuthException(
                HttpStatus.UNPROCESSABLE_CONTENT,
                "MANDATORY_CONSENT_REQUIRED",
                "Bắt buộc đồng ý điều khoản dịch vụ cốt lõi để tạo tài khoản.",
                Map.of("coreConsentGranted", "Cần đồng ý điều khoản dịch vụ cốt lõi.")
            );
        }

        if (userRepository.existsByEmail(normalizedEmail)) {
            throw new AuthException(
                HttpStatus.CONFLICT,
                "ACCOUNT_ALREADY_EXISTS",
                "Email này đã được đăng ký tài khoản.",
                Map.of("email", "Email đã tồn tại.")
            );
        }

        UserEntity user = new UserEntity();
        user.setEmail(normalizedEmail);
        user.setPasswordHash(passwordEncoder.encode(req.password()));
        user.setBirthDate(req.birthDate());
        user.setAgeConfirmed18Plus(true);
        user.setAccountStatus(AccountStatus.ACTIVE);
        user.setCreatedAt(now);
        user.setUpdatedAt(now);

        UserEntity savedUser;
        try {
            savedUser = userRepository.saveAndFlush(user);
        } catch (DataIntegrityViolationException ex) {
            throw new AuthException(
                HttpStatus.CONFLICT,
                "ACCOUNT_ALREADY_EXISTS",
                "Email này đã được đăng ký tài khoản.",
                Map.of("email", "Email đã tồn tại.")
            );
        }

        String policyVersion = (req.policyVersion() == null || req.policyVersion().isBlank())
            ? DEFAULT_POLICY_VERSION
            : req.policyVersion().trim();
        boolean aiVisionGranted = Boolean.TRUE.equals(req.aiVisionConsentGranted());

        ConsentRecordEntity coreConsent = createConsent(savedUser.getId(), ConsentPurpose.CORE_SERVICE, policyVersion, true, now);
        ConsentRecordEntity aiConsent = createConsent(savedUser.getId(), ConsentPurpose.AI_VISION, policyVersion, aiVisionGranted, now);
        consentRecordRepository.saveAll(List.of(coreConsent, aiConsent));

        IssuedRefreshToken refresh = refreshTokenStore.issueNewFamily(
            savedUser.getId(),
            now,
            authProperties.getJwt().getRefreshTtlDays()
        );
        String accessToken = jwtTokenService.issueAccessToken(savedUser.getId(), savedUser.getEmail());
        log.info("Auth event=REGISTER_SUCCESS userId={}", savedUser.getId());
        return new AuthSessionResult(
            new AuthResponse(accessToken, "Bearer", jwtTokenService.getAccessTtlSeconds(), toUserSummary(savedUser, List.of(coreConsent, aiConsent))),
            refresh.rawToken()
        );
    }

    public AuthSessionResult login(LoginRequest req, String clientIp) {
        if (req.password().getBytes(StandardCharsets.UTF_8).length > 72) {
            throw invalidCredentials();
        }
        String normalizedEmail = normalizeEmail(req.email());
        String rateKey = normalizedEmail + "|" + (clientIp == null ? "unknown" : clientIp);

        if (loginRateLimiter.isBlocked(rateKey)) {
            log.warn("Auth event=LOGIN_RATE_LIMITED");
            throw new AuthException(
                HttpStatus.TOO_MANY_REQUESTS,
                "AUTH_RATE_LIMITED",
                "Bạn đã thử đăng nhập quá nhiều lần. Vui lòng thử lại sau ít phút."
            );
        }

        UserEntity user = userRepository.findByEmail(normalizedEmail).orElse(null);
        if (user == null) {
            passwordEncoder.matches(req.password(), dummyHash);
            loginRateLimiter.recordFailure(rateKey);
            throw invalidCredentials();
        }
        if (user.getAccountStatus() != AccountStatus.ACTIVE || !passwordEncoder.matches(req.password(), user.getPasswordHash())) {
            loginRateLimiter.recordFailure(rateKey);
            throw invalidCredentials();
        }

        loginRateLimiter.recordSuccess(rateKey);
        Instant now = clock.instant();
        IssuedRefreshToken refresh = refreshTokenStore.issueNewFamily(
            user.getId(),
            now,
            authProperties.getJwt().getRefreshTtlDays()
        );
        String accessToken = jwtTokenService.issueAccessToken(user.getId(), user.getEmail());
        List<ConsentRecordEntity> consents = consentRecordRepository.findByUserIdOrderByRecordedAtAsc(user.getId());
        log.info("Auth event=LOGIN_SUCCESS userId={}", user.getId());
        return new AuthSessionResult(
            new AuthResponse(accessToken, "Bearer", jwtTokenService.getAccessTtlSeconds(), toUserSummary(user, consents)),
            refresh.rawToken()
        );
    }

    public AuthSessionResult refresh(String rawRefreshToken, String requestId) {
        Instant now = clock.instant();
        RotationResult result = refreshTokenStore.rotateAtomically(
            rawRefreshToken,
            now,
            authProperties.getJwt().getRefreshTtlDays()
        );

        if (result.status() == RotationStatus.REUSE_OR_CONFLICT) {
            refreshTokenStore.revokeFamilyCommitted(
                result.tokenFamilyId(),
                result.userId(),
                "REFRESH_TOKEN_REUSE_DETECTED",
                requestId,
                now
            );
            log.warn("Auth event=REFRESH_TOKEN_REUSE_DETECTED familyId={} requestId={}", result.tokenFamilyId(), requestId);
            throw new AuthException(
                HttpStatus.UNAUTHORIZED,
                "REFRESH_TOKEN_REUSE_OR_CONFLICT",
                "Phiên đăng nhập không hợp lệ hoặc đã được sử dụng lại. Vui lòng đăng nhập lại."
            );
        }

        if (result.status() != RotationStatus.SUCCESS) {
            throw new AuthException(
                HttpStatus.UNAUTHORIZED,
                "INVALID_REFRESH_TOKEN",
                "Phiên làm mới đã hết hạn hoặc không hợp lệ. Vui lòng đăng nhập lại."
            );
        }

        UserEntity user = userRepository.findById(result.userId())
            .filter(u -> u.getAccountStatus() == AccountStatus.ACTIVE)
            .orElseThrow(() -> new AuthException(
                HttpStatus.UNAUTHORIZED,
                "INVALID_REFRESH_TOKEN",
                "Tài khoản không khả dụng. Vui lòng đăng nhập lại."
            ));

        String accessToken = jwtTokenService.issueAccessToken(user.getId(), user.getEmail());
        List<ConsentRecordEntity> consents = consentRecordRepository.findByUserIdOrderByRecordedAtAsc(user.getId());
        return new AuthSessionResult(
            new AuthResponse(accessToken, "Bearer", jwtTokenService.getAccessTtlSeconds(), toUserSummary(user, consents)),
            result.newRawToken()
        );
    }

    public void logout(String rawRefreshToken, String requestId) {
        refreshTokenStore.revokeByRawToken(rawRefreshToken, requestId, clock.instant());
        log.info("Auth event=LOGOUT requestId={}", requestId);
    }

    @Transactional(readOnly = true)
    public UserSummary getCurrentUser(CurrentUserPrincipal principal) {
        UserEntity user = userRepository.findById(principal.userId())
            .filter(u -> u.getAccountStatus() == AccountStatus.ACTIVE)
            .orElseThrow(() -> new AuthException(
                HttpStatus.UNAUTHORIZED,
                "UNAUTHORIZED",
                "Phiên đăng nhập không hợp lệ."
            ));
        List<ConsentRecordEntity> consents = consentRecordRepository.findByUserIdOrderByRecordedAtAsc(user.getId());
        return toUserSummary(user, consents);
    }

    private ConsentRecordEntity createConsent(Long userId, ConsentPurpose purpose, String policyVersion, boolean granted, Instant now) {
        ConsentRecordEntity c = new ConsentRecordEntity();
        c.setUserId(userId);
        c.setPurpose(purpose);
        c.setPolicyVersion(policyVersion);
        c.setGranted(granted);
        c.setRecordedAt(now);
        return c;
    }

    private UserSummary toUserSummary(UserEntity user, List<ConsentRecordEntity> consents) {
        List<ConsentSummary> list = consents.stream()
            .map(c -> new ConsentSummary(c.getPurpose(), c.getPolicyVersion(), c.isGranted(), c.getRecordedAt()))
            .toList();
        return new UserSummary(
            user.getId(),
            user.getEmail(),
            user.getAccountStatus(),
            user.isAgeConfirmed18Plus(),
            list,
            ageEligibilityPolicy.evaluate(user)
        );
    }

    private static void validatePasswordByteLength(String password) {
        if (password.getBytes(StandardCharsets.UTF_8).length > 72) {
            throw new AuthException(
                HttpStatus.BAD_REQUEST,
                "VALIDATION_ERROR",
                "Mật khẩu vượt quá giới hạn 72 byte (UTF-8).",
                Map.of("password", "Mật khẩu không được vượt quá 72 byte (UTF-8).")
            );
        }
    }

    private static AuthException invalidCredentials() {
        return new AuthException(
            HttpStatus.UNAUTHORIZED,
            "INVALID_CREDENTIALS",
            "Email hoặc mật khẩu không chính xác."
        );
    }

    private static String normalizeEmail(String email) {
        return email.trim().toLowerCase(Locale.ROOT);
    }
}
