package vn.healthmate.api.admin;

import java.nio.charset.StandardCharsets;
import java.security.SecureRandom;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.time.Period;
import java.util.Base64;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import vn.healthmate.api.admin.AdminDtos.ActivateCoachRequest;
import vn.healthmate.api.admin.AdminDtos.ActivateCoachResponse;
import vn.healthmate.api.admin.AdminDtos.AdminUserPageResponse;
import vn.healthmate.api.admin.AdminDtos.AdminUserSummary;
import vn.healthmate.api.admin.AdminDtos.ProvisionCoachRequest;
import vn.healthmate.api.admin.AdminDtos.ProvisionCoachResponse;
import vn.healthmate.api.admin.AdminDtos.UpdateUserStatusRequest;
import vn.healthmate.api.auth.AccountStatus;
import vn.healthmate.api.auth.AuthException;
import vn.healthmate.api.auth.AuthProperties;
import vn.healthmate.api.auth.AuthSecurityEventEntity;
import vn.healthmate.api.auth.AuthSecurityEventRepository;
import vn.healthmate.api.auth.CurrentUserPrincipal;
import vn.healthmate.api.auth.LoginRateLimiter;
import vn.healthmate.api.auth.RefreshTokenRepository;
import vn.healthmate.api.auth.RefreshTokenStore;
import vn.healthmate.api.auth.Role;
import vn.healthmate.api.auth.UserEntity;
import vn.healthmate.api.auth.UserRepository;
import vn.healthmate.api.eligibility.AgeBand;
import vn.healthmate.api.eligibility.AgeEligibilityPolicy;

@Service
public class AdminService {

    private static final Logger log = LoggerFactory.getLogger(AdminService.class);
    private static final SecureRandom SECURE_RANDOM = new SecureRandom();
    private static final int MIN_ADULT_AGE = 18;
    private static final int MAX_VALID_AGE = 120;
    private static final LocalDate UNCONFIRMED_BIRTH_DATE_SENTINEL = LocalDate.of(1900, 1, 1);

    private final UserRepository userRepository;
    private final CoachProfileRepository coachProfileRepository;
    private final CoachInvitationRepository coachInvitationRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final AuthSecurityEventRepository securityEventRepository;
    private final AuditLogService auditLogService;
    private final PasswordEncoder passwordEncoder;
    private final LoginRateLimiter loginRateLimiter;
    private final AuthProperties authProperties;
    private final AgeEligibilityPolicy ageEligibilityPolicy;
    private final Clock clock;

    public AdminService(
        UserRepository userRepository,
        CoachProfileRepository coachProfileRepository,
        CoachInvitationRepository coachInvitationRepository,
        RefreshTokenRepository refreshTokenRepository,
        AuthSecurityEventRepository securityEventRepository,
        AuditLogService auditLogService,
        PasswordEncoder passwordEncoder,
        LoginRateLimiter loginRateLimiter,
        AuthProperties authProperties,
        AgeEligibilityPolicy ageEligibilityPolicy,
        Clock clock
    ) {
        this.userRepository = userRepository;
        this.coachProfileRepository = coachProfileRepository;
        this.coachInvitationRepository = coachInvitationRepository;
        this.refreshTokenRepository = refreshTokenRepository;
        this.securityEventRepository = securityEventRepository;
        this.auditLogService = auditLogService;
        this.passwordEncoder = passwordEncoder;
        this.loginRateLimiter = loginRateLimiter;
        this.authProperties = authProperties;
        this.ageEligibilityPolicy = ageEligibilityPolicy;
        this.clock = clock;
    }

    @Transactional
    public ProvisionCoachResponse provisionCoach(
        ProvisionCoachRequest req,
        CurrentUserPrincipal adminPrincipal,
        String requestId
    ) {
        String normalizedEmail = normalizeEmail(req.email());
        Instant now = clock.instant();
        LocalDate today = LocalDate.now(clock);

        if (userRepository.existsByEmail(normalizedEmail)) {
            throw new AuthException(
                HttpStatus.CONFLICT,
                "ACCOUNT_ALREADY_EXISTS",
                "Email này đã được đăng ký tài khoản.",
                Map.of("email", "Email đã tồn tại.")
            );
        }

        LocalDate birthDateToStore;
        if (req.birthDate() != null) {
            validateAdultBirthDate(req.birthDate(), today);
            birthDateToStore = req.birthDate();
        } else {
            birthDateToStore = UNCONFIRMED_BIRTH_DATE_SENTINEL;
        }

        UserEntity coachUser = new UserEntity();
        coachUser.setEmail(normalizedEmail);
        coachUser.setPasswordHash(passwordEncoder.encode(generateRandomSecret(32)));
        coachUser.setDisplayName(req.displayName());
        coachUser.setRole(Role.COACH);
        coachUser.setMustChangePassword(false);
        coachUser.setBirthDate(birthDateToStore);
        coachUser.setAgeConfirmed18Plus(false);
        coachUser.setAccountStatus(AccountStatus.INVITED);
        coachUser.setCreatedAt(now);
        coachUser.setUpdatedAt(now);

        UserEntity savedUser;
        try {
            savedUser = userRepository.saveAndFlush(coachUser);
        } catch (DataIntegrityViolationException ex) {
            throw new AuthException(
                HttpStatus.CONFLICT,
                "ACCOUNT_ALREADY_EXISTS",
                "Email này đã được đăng ký tài khoản.",
                Map.of("email", "Email đã tồn tại.")
            );
        }

        CoachProfileEntity profile = new CoachProfileEntity();
        profile.setUserId(savedUser.getId());
        profile.setProfessionalCategory(req.professionalCategory());
        profile.setBio(req.bio());
        profile.setNonMedicalScopeAcknowledged(false);
        profile.setAcknowledgedAt(null);
        profile.setUpdatedAt(now);
        coachProfileRepository.save(profile);

        String rawToken = generateRandomSecret(32);
        Instant expiresAt = now.plus(Duration.ofHours(authProperties.getInvitation().getTtlHours()));

        CoachInvitationEntity invitation = new CoachInvitationEntity();
        invitation.setUserId(savedUser.getId());
        invitation.setTokenHash(RefreshTokenStore.sha256Hex(rawToken));
        invitation.setInvitedByAdminId(adminPrincipal.userId());
        invitation.setExpiresAt(expiresAt);
        invitation.setCreatedAt(now);
        coachInvitationRepository.save(invitation);

        auditLogService.record(
            adminPrincipal.userId(),
            adminPrincipal.role(),
            "COACH_PROVISIONED",
            "USER",
            String.valueOf(savedUser.getId()),
            requestId,
            now
        );

        log.info("Admin event=COACH_PROVISIONED adminUserId={} coachUserId={}", adminPrincipal.userId(), savedUser.getId());

        return new ProvisionCoachResponse(
            savedUser.getId(),
            savedUser.getEmail(),
            savedUser.getDisplayName(),
            profile.getProfessionalCategory(),
            profile.getBio(),
            savedUser.getAccountStatus(),
            expiresAt,
            rawToken,
            rawToken,
            "/activate-invite?token=" + rawToken
        );
    }

    @Transactional
    public ActivateCoachResponse activateCoachInvite(
        ActivateCoachRequest req,
        String clientIp,
        String requestId
    ) {
        String rateKey = "activate|" + (clientIp == null ? "unknown" : clientIp);
        if (loginRateLimiter.isBlocked(rateKey)) {
            log.warn("Auth event=ACTIVATE_INVITE_RATE_LIMITED requestId={}", requestId);
            throw new AuthException(
                HttpStatus.TOO_MANY_REQUESTS,
                "AUTH_RATE_LIMITED",
                "Bạn đã thử kích hoạt quá nhiều lần. Vui lòng thử lại sau ít phút."
            );
        }

        validatePasswordByteLength(req.password());

        Instant now = clock.instant();
        LocalDate today = LocalDate.now(clock);
        String tokenHash = RefreshTokenStore.sha256Hex(req.token());

        CoachInvitationEntity invitation = coachInvitationRepository.findByTokenHash(tokenHash)
            .orElse(null);

        if (invitation == null
            || invitation.getUsedAt() != null
            || invitation.getRevokedAt() != null
            || !invitation.getExpiresAt().isAfter(now)) {
            loginRateLimiter.recordFailure(rateKey);
            throw invitationInvalidOrExpired();
        }

        UserEntity user = userRepository.findById(invitation.getUserId()).orElse(null);
        if (user == null || user.getRole() != Role.COACH || user.getAccountStatus() != AccountStatus.INVITED) {
            loginRateLimiter.recordFailure(rateKey);
            throw invitationInvalidOrExpired();
        }

        CoachProfileEntity profile = coachProfileRepository.findById(user.getId())
            .orElseThrow(AdminService::invitationInvalidOrExpired);

        if (!Boolean.TRUE.equals(req.nonMedicalScopeAcknowledged())) {
            throw new AuthException(
                HttpStatus.UNPROCESSABLE_CONTENT,
                "NON_MEDICAL_SCOPE_ACKNOWLEDGEMENT_REQUIRED",
                "Bắt buộc xác nhận phạm vi tư vấn dinh dưỡng phi y tế trước khi kích hoạt tài khoản Coach.",
                Map.of("nonMedicalScopeAcknowledged", "Cần xác nhận phạm vi phi y tế.")
            );
        }

        LocalDate effectiveBirthDate = req.birthDate() != null ? req.birthDate() : user.getBirthDate();
        validateAdultBirthDate(effectiveBirthDate, today);

        UserEntity eligibilityCandidate = new UserEntity();
        eligibilityCandidate.setEmail(user.getEmail());
        eligibilityCandidate.setBirthDate(effectiveBirthDate);
        eligibilityCandidate.setAccountStatus(AccountStatus.ACTIVE);
        if (ageEligibilityPolicy.evaluate(eligibilityCandidate).ageBand() != AgeBand.ADULT_18_PLUS) {
            throw new AuthException(
                HttpStatus.UNPROCESSABLE_CONTENT,
                "AGE_ELIGIBILITY_UNDER_18",
                "Tài khoản Coach bắt buộc từ đủ 18 tuổi trở lên.",
                Map.of("birthDate", "Người dùng phải từ đủ 18 tuổi trở lên.")
            );
        }

        int updated = coachInvitationRepository.markUsedIfValid(invitation.getId(), now);
        if (updated != 1) {
            loginRateLimiter.recordFailure(rateKey);
            throw invitationInvalidOrExpired();
        }

        user.setPasswordHash(passwordEncoder.encode(req.password()));
        if (req.displayName() != null && !req.displayName().isBlank()) {
            user.setDisplayName(req.displayName());
        }
        user.setBirthDate(effectiveBirthDate);
        user.setAgeConfirmed18Plus(true);
        user.setAccountStatus(AccountStatus.ACTIVE);
        user.setMustChangePassword(false);
        user.setUpdatedAt(now);
        userRepository.save(user);

        profile.setNonMedicalScopeAcknowledged(true);
        profile.setAcknowledgedAt(now);
        profile.setUpdatedAt(now);
        coachProfileRepository.save(profile);

        auditLogService.record(
            user.getId(),
            Role.COACH.name(),
            "COACH_ACTIVATED",
            "USER",
            String.valueOf(user.getId()),
            requestId,
            now
        );

        loginRateLimiter.recordSuccess(rateKey);
        log.info("Auth event=COACH_ACTIVATED userId={}", user.getId());

        return new ActivateCoachResponse(
            user.getId(),
            user.getEmail(),
            user.getDisplayName(),
            user.getRole(),
            user.getAccountStatus(),
            profile.getProfessionalCategory(),
            profile.isNonMedicalScopeAcknowledged(),
            profile.getAcknowledgedAt(),
            "Kích hoạt tài khoản Coach thành công. Bạn có thể đăng nhập ngay bây giờ."
        );
    }

    @Transactional(readOnly = true)
    public AdminUserPageResponse listUsers(
        Role role,
        AccountStatus status,
        String q,
        int page,
        int size
    ) {
        int safePage = Math.max(0, page);
        int safeSize = Math.min(Math.max(1, size), 100);
        String normalizedQuery = (q == null || q.isBlank()) ? null : q.trim();

        Page<UserEntity> resultPage = userRepository.searchOperationalUsers(
            role,
            status,
            normalizedQuery,
            PageRequest.of(safePage, safeSize, Sort.by(Sort.Direction.DESC, "createdAt", "id"))
        );

        List<Long> coachIds = resultPage.getContent().stream()
            .filter(u -> u.getRole() == Role.COACH)
            .map(UserEntity::getId)
            .toList();

        Map<Long, CoachProfileEntity> coachProfilesById = coachIds.isEmpty()
            ? Map.of()
            : coachProfileRepository.findAllById(coachIds).stream()
                .collect(Collectors.toMap(CoachProfileEntity::getUserId, Function.identity()));

        List<AdminUserSummary> items = resultPage.getContent().stream()
            .map(user -> toAdminUserSummary(user, coachProfilesById.get(user.getId())))
            .toList();

        return new AdminUserPageResponse(
            items,
            resultPage.getNumber(),
            resultPage.getSize(),
            resultPage.getTotalElements(),
            resultPage.getTotalPages()
        );
    }

    @Transactional
    public AdminUserSummary updateUserStatus(
        Long targetUserId,
        UpdateUserStatusRequest req,
        CurrentUserPrincipal adminPrincipal,
        String requestId
    ) {
        if (adminPrincipal.userId().equals(targetUserId)) {
            throw new AuthException(
                HttpStatus.CONFLICT,
                "SELF_STATUS_CHANGE_FORBIDDEN",
                "Quản trị viên không thể tự thay đổi trạng thái tài khoản của chính mình."
            );
        }

        AccountStatus desiredStatus = req.status();
        if (desiredStatus != AccountStatus.ACTIVE && desiredStatus != AccountStatus.SUSPENDED) {
            throw new AuthException(
                HttpStatus.BAD_REQUEST,
                "VALIDATION_ERROR",
                "Chỉ hỗ trợ chuyển trạng thái tài khoản sang ACTIVE hoặc SUSPENDED.",
                Map.of("status", "Trạng thái mục tiêu phải là ACTIVE hoặc SUSPENDED.")
            );
        }

        UserEntity target = userRepository.findById(targetUserId)
            .orElseThrow(() -> new AuthException(
                HttpStatus.NOT_FOUND,
                "USER_NOT_FOUND",
                "Không tìm thấy tài khoản người dùng."
            ));

        AccountStatus currentStatus = target.getAccountStatus();
        if (currentStatus == AccountStatus.DELETED || currentStatus == AccountStatus.DELETION_PENDING) {
            throw new AuthException(
                HttpStatus.CONFLICT,
                "INVALID_STATUS_TRANSITION",
                "Không thể thay đổi trạng thái của tài khoản đang chờ xóa hoặc đã xóa."
            );
        }
        if (desiredStatus == AccountStatus.ACTIVE
            && (currentStatus == AccountStatus.INVITED || !target.isAgeConfirmed18Plus())) {
            throw new AuthException(
                HttpStatus.CONFLICT,
                "INVALID_STATUS_TRANSITION",
                "Không thể kích hoạt trực tiếp tài khoản chưa hoàn tất xác nhận lời mời."
            );
        }

        Instant now = clock.instant();
        target.setAccountStatus(desiredStatus);
        target.setUpdatedAt(now);
        userRepository.save(target);

        if (desiredStatus == AccountStatus.SUSPENDED) {
            refreshTokenRepository.revokeAllForUser(targetUserId, now);
            coachInvitationRepository.revokePendingForUser(targetUserId, now);

            AuthSecurityEventEntity event = new AuthSecurityEventEntity();
            event.setUserId(targetUserId);
            event.setEventType("ACCOUNT_SUSPENDED_SESSIONS_REVOKED");
            event.setRequestId(requestId);
            event.setCreatedAt(now);
            securityEventRepository.save(event);

            auditLogService.record(
                adminPrincipal.userId(),
                adminPrincipal.role(),
                "USER_SUSPENDED",
                "USER",
                String.valueOf(targetUserId),
                requestId,
                now
            );
            log.info("Admin event=USER_SUSPENDED adminUserId={} targetUserId={}", adminPrincipal.userId(), targetUserId);
        } else {
            auditLogService.record(
                adminPrincipal.userId(),
                adminPrincipal.role(),
                "USER_REACTIVATED",
                "USER",
                String.valueOf(targetUserId),
                requestId,
                now
            );
            log.info("Admin event=USER_REACTIVATED adminUserId={} targetUserId={}", adminPrincipal.userId(), targetUserId);
        }

        CoachProfileEntity profile = target.getRole() == Role.COACH
            ? coachProfileRepository.findById(target.getId()).orElse(null)
            : null;
        return toAdminUserSummary(target, profile);
    }

    private static AdminUserSummary toAdminUserSummary(UserEntity user, CoachProfileEntity profile) {
        return new AdminUserSummary(
            user.getId(),
            user.getEmail(),
            user.getDisplayName(),
            user.getRole(),
            user.getAccountStatus(),
            user.isMustChangePassword(),
            user.getCreatedAt(),
            profile != null ? profile.getProfessionalCategory() : null,
            profile != null ? profile.isNonMedicalScopeAcknowledged() : null
        );
    }

    private static void validateAdultBirthDate(LocalDate birthDate, LocalDate today) {
        if (birthDate == null || birthDate.isAfter(today)) {
            throw new AuthException(
                HttpStatus.UNPROCESSABLE_CONTENT,
                "AGE_ELIGIBILITY_UNDER_18",
                "Phiên bản V1 chỉ dành cho người trưởng thành từ đủ 18 tuổi trở lên.",
                Map.of("birthDate", "Ngày sinh phải hợp lệ và từ đủ 18 tuổi trở lên.")
            );
        }
        int age = Period.between(birthDate, today).getYears();
        if (age < MIN_ADULT_AGE || age > MAX_VALID_AGE) {
            throw new AuthException(
                HttpStatus.UNPROCESSABLE_CONTENT,
                "AGE_ELIGIBILITY_UNDER_18",
                "Phiên bản V1 chỉ dành cho người trưởng thành từ đủ 18 tuổi trở lên.",
                Map.of("birthDate", "Người dùng phải từ đủ 18 tuổi trở lên.")
            );
        }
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

    private static AuthException invitationInvalidOrExpired() {
        return new AuthException(
            HttpStatus.GONE,
            "INVITATION_INVALID_OR_EXPIRED",
            "Liên kết kích hoạt không hợp lệ, đã được sử dụng hoặc đã hết hạn."
        );
    }

    private static String generateRandomSecret(int numBytes) {
        byte[] bytes = new byte[numBytes];
        SECURE_RANDOM.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    private static String normalizeEmail(String email) {
        return email.trim().toLowerCase(Locale.ROOT);
    }
}
