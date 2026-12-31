package vn.healthmate.api.application;

import java.nio.charset.StandardCharsets;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.time.Period;
import java.time.temporal.ChronoUnit;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import vn.healthmate.api.admin.AuditLogService;
import vn.healthmate.api.admin.CoachProfileEntity;
import vn.healthmate.api.admin.CoachProfileRepository;
import vn.healthmate.api.application.CoachApplicationDtos.AdminCoachApplicationPageResponse;
import vn.healthmate.api.application.CoachApplicationDtos.ApplicantStatusResponse;
import vn.healthmate.api.application.CoachApplicationDtos.ApproveCoachApplicationRequest;
import vn.healthmate.api.application.CoachApplicationDtos.CoachApplicationResponse;
import vn.healthmate.api.application.CoachApplicationDtos.PublicCoachApplicationRequest;
import vn.healthmate.api.application.CoachApplicationDtos.RejectCoachApplicationRequest;
import vn.healthmate.api.application.CoachApplicationDtos.UpgradeCoachApplicationRequest;
import vn.healthmate.api.assignment.AssignmentStatus;
import vn.healthmate.api.assignment.CoachAssignmentRepository;
import vn.healthmate.api.auth.AccountStatus;
import vn.healthmate.api.auth.AuthException;
import vn.healthmate.api.auth.ConsentPurpose;
import vn.healthmate.api.auth.ConsentRecordEntity;
import vn.healthmate.api.auth.ConsentRecordRepository;
import vn.healthmate.api.auth.CurrentUserPrincipal;
import vn.healthmate.api.auth.LoginRateLimiter;
import vn.healthmate.api.auth.RefreshTokenRepository;
import vn.healthmate.api.auth.Role;
import vn.healthmate.api.auth.UserEntity;
import vn.healthmate.api.auth.UserRepository;
import vn.healthmate.api.notification.NotificationEventType;
import vn.healthmate.api.notification.NotificationService;

@Service
public class CoachApplicationService {

    public static final Duration REJECTION_COOLDOWN = Duration.ofHours(24);
    private static final String AUDIT_TARGET_TYPE = "COACH_APPLICATION";
    private static final String DEFAULT_POLICY_VERSION = "cr4-v1";

    private final CoachApplicationRepository applicationRepository;
    private final UserRepository userRepository;
    private final CoachProfileRepository coachProfileRepository;
    private final CoachAssignmentRepository assignmentRepository;
    private final ConsentRecordRepository consentRecordRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final AuditLogService auditLogService;
    private final NotificationService notificationService;
    private final PasswordEncoder passwordEncoder;
    private final LoginRateLimiter loginRateLimiter;
    private final Clock clock;

    public CoachApplicationService(
        CoachApplicationRepository applicationRepository,
        UserRepository userRepository,
        CoachProfileRepository coachProfileRepository,
        CoachAssignmentRepository assignmentRepository,
        ConsentRecordRepository consentRecordRepository,
        RefreshTokenRepository refreshTokenRepository,
        AuditLogService auditLogService,
        NotificationService notificationService,
        PasswordEncoder passwordEncoder,
        LoginRateLimiter loginRateLimiter,
        Clock clock
    ) {
        this.applicationRepository = applicationRepository;
        this.userRepository = userRepository;
        this.coachProfileRepository = coachProfileRepository;
        this.assignmentRepository = assignmentRepository;
        this.consentRecordRepository = consentRecordRepository;
        this.refreshTokenRepository = refreshTokenRepository;
        this.auditLogService = auditLogService;
        this.notificationService = notificationService;
        this.passwordEncoder = passwordEncoder;
        this.loginRateLimiter = loginRateLimiter;
        this.clock = clock;
    }

    @Transactional
    public CoachApplicationResponse submitPublicApplication(
        PublicCoachApplicationRequest req,
        String clientIp,
        String requestId
    ) {
        String rateKey = "coach-app|" + (clientIp == null ? "unknown" : clientIp);
        if (loginRateLimiter.isBlocked(rateKey)) {
            throw new AuthException(
                HttpStatus.TOO_MANY_REQUESTS,
                "RATE_LIMIT_EXCEEDED",
                "Bạn đã gửi quá nhiều yêu cầu nộp đơn. Vui lòng thử lại sau ít phút."
            );
        }
        loginRateLimiter.recordFailure(rateKey);

        if (req.password().getBytes(StandardCharsets.UTF_8).length > 72) {
            throw new AuthException(
                HttpStatus.BAD_REQUEST,
                "VALIDATION_ERROR",
                "Mật khẩu vượt quá giới hạn 72 byte (UTF-8).",
                Map.of("password", "Mật khẩu không được vượt quá 72 byte (UTF-8).")
            );
        }

        Instant now = nowSeconds();
        LocalDate today = LocalDate.now(clock);
        if (!Boolean.TRUE.equals(req.ageConfirmed18Plus())
            || req.birthDate().isAfter(today)
            || Period.between(req.birthDate(), today).getYears() < 18) {
            throw new AuthException(
                HttpStatus.UNPROCESSABLE_CONTENT,
                "AGE_ELIGIBILITY_UNDER_18",
                "Phiên bản V1 chỉ dành cho người trưởng thành từ đủ 18 tuổi trở lên.",
                Map.of("birthDate", "Ứng viên phải từ đủ 18 tuổi trở lên.")
            );
        }
        if (!Boolean.TRUE.equals(req.coreConsentGranted())) {
            throw new AuthException(
                HttpStatus.UNPROCESSABLE_CONTENT,
                "CORE_CONSENT_REQUIRED",
                "Bắt buộc đồng ý điều khoản dịch vụ cốt lõi để nộp đơn.",
                Map.of("coreConsentGranted", "Cần đồng ý điều khoản dịch vụ cốt lõi.")
            );
        }
        if (!Boolean.TRUE.equals(req.nonMedicalScopeAcknowledged())) {
            throw new AuthException(
                HttpStatus.UNPROCESSABLE_CONTENT,
                "NON_MEDICAL_SCOPE_REQUIRED",
                "Ứng viên bắt buộc cam kết phạm vi hỗ trợ dinh dưỡng và thể hình phi y khoa.",
                Map.of("nonMedicalScopeAcknowledged", "Cần xác nhận cam kết phi y khoa.")
            );
        }

        String normalizedEmail = req.email().trim().toLowerCase(Locale.ROOT);
        if (userRepository.existsByEmail(normalizedEmail)) {
            throw new AuthException(
                HttpStatus.CONFLICT,
                "ACCOUNT_ALREADY_EXISTS",
                "Email này đã được đăng ký tài khoản. Vui lòng đăng nhập nếu muốn nộp đơn nâng cấp từ tài khoản Khách hàng.",
                Map.of("email", "Email đã tồn tại.")
            );
        }

        // Public Coach applicants ALWAYS start with Role.CLIENT (DEC-02, zero public escalation)
        UserEntity user = new UserEntity();
        user.setEmail(normalizedEmail);
        user.setPasswordHash(passwordEncoder.encode(req.password()));
        user.setDisplayName(req.displayName().trim());
        user.setRole(Role.CLIENT);
        user.setMustChangePassword(false);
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

        ConsentRecordEntity coreConsent = new ConsentRecordEntity();
        coreConsent.setUserId(savedUser.getId());
        coreConsent.setPurpose(ConsentPurpose.CORE_SERVICE);
        coreConsent.setPolicyVersion(DEFAULT_POLICY_VERSION);
        coreConsent.setGranted(true);
        coreConsent.setRecordedAt(now);
        consentRecordRepository.saveAndFlush(coreConsent);

        CoachApplicationEntity app = createPendingApplication(
            savedUser.getId(),
            req.professionalCategory(),
            req.bio(),
            req.qualificationsSummary(),
            now
        );

        auditLogService.record(
            savedUser.getId(),
            Role.CLIENT.name(),
            "COACH_APPLICATION_SUBMITTED",
            AUDIT_TARGET_TYPE,
            String.valueOf(app.getId()),
            requestId,
            now
        );

        notifyActiveAdminsNewApplication(app, savedUser.getDisplayName(), now);
        return toResponse(app, savedUser);
    }

    @Transactional
    public CoachApplicationResponse submitUpgradeApplication(
        UpgradeCoachApplicationRequest req,
        CurrentUserPrincipal clientPrincipal,
        String requestId
    ) {
        if (!Boolean.TRUE.equals(req.nonMedicalScopeAcknowledged())) {
            throw new AuthException(
                HttpStatus.UNPROCESSABLE_CONTENT,
                "NON_MEDICAL_SCOPE_REQUIRED",
                "Ứng viên bắt buộc cam kết phạm vi hỗ trợ dinh dưỡng và thể hình phi y khoa.",
                Map.of("nonMedicalScopeAcknowledged", "Cần xác nhận cam kết phi y khoa.")
            );
        }

        UserEntity applicant = userRepository.findByIdForUpdate(clientPrincipal.userId())
            .orElseThrow(() -> new AuthException(
                HttpStatus.UNAUTHORIZED,
                "UNAUTHORIZED",
                "Phiên đăng nhập không hợp lệ."
            ));

        if (applicant.getAccountStatus() != AccountStatus.ACTIVE) {
            throw new AuthException(
                HttpStatus.FORBIDDEN,
                "ACCOUNT_INACTIVE",
                "Tài khoản hiện không ở trạng thái hoạt động."
            );
        }
        if (applicant.getRole() != Role.CLIENT) {
            throw new AuthException(
                HttpStatus.CONFLICT,
                "INVALID_APPLICANT_ROLE",
                "Chỉ tài khoản Khách hàng mới có thể nộp đơn đăng ký làm Huấn luyện viên."
            );
        }

        if (applicationRepository.existsByUserIdAndStatus(applicant.getId(), CoachApplicationStatus.PENDING_REVIEW)) {
            throw pendingAlreadyExists();
        }

        Instant now = nowSeconds();
        Optional<CoachApplicationEntity> lastRejected = applicationRepository
            .findFirstByUserIdAndStatusOrderByReviewedAtDescIdDesc(applicant.getId(), CoachApplicationStatus.REJECTED);
        if (lastRejected.isPresent() && lastRejected.get().getReviewedAt() != null) {
            Instant eligibleAt = lastRejected.get().getReviewedAt().plus(REJECTION_COOLDOWN);
            if (now.isBefore(eligibleAt)) {
                throw new AuthException(
                    HttpStatus.CONFLICT,
                    "REAPPLICATION_COOLDOWN_ACTIVE",
                    "Bạn cần chờ đủ 24 giờ kể từ lần từ chối gần nhất trước khi nộp lại đơn đăng ký Huấn luyện viên."
                );
            }
        }

        CoachApplicationEntity app = createPendingApplication(
            applicant.getId(),
            req.professionalCategory(),
            req.bio(),
            req.qualificationsSummary(),
            now
        );

        auditLogService.record(
            applicant.getId(),
            applicant.getRole().name(),
            "COACH_APPLICATION_SUBMITTED",
            AUDIT_TARGET_TYPE,
            String.valueOf(app.getId()),
            requestId,
            now
        );

        notifyActiveAdminsNewApplication(app, applicant.getDisplayName(), now);
        return toResponse(app, applicant);
    }

    @Transactional(readOnly = true)
    public ApplicantStatusResponse getMyStatus(CurrentUserPrincipal principal) {
        UserEntity user = userRepository.findById(principal.userId())
            .orElseThrow(() -> new AuthException(HttpStatus.UNAUTHORIZED, "UNAUTHORIZED", "Phiên đăng nhập không hợp lệ."));
        Optional<CoachApplicationEntity> latestOpt = applicationRepository
            .findFirstByUserIdOrderBySubmittedAtDescIdDesc(user.getId());

        if (latestOpt.isEmpty()) {
            boolean canSubmit = user.getRole() == Role.CLIENT && user.getAccountStatus() == AccountStatus.ACTIVE;
            return new ApplicantStatusResponse(false, canSubmit, null, null);
        }

        CoachApplicationEntity latest = latestOpt.get();
        Instant now = nowSeconds();
        Instant nextEligibleAt = null;
        boolean canSubmit = false;
        if (user.getRole() == Role.CLIENT && user.getAccountStatus() == AccountStatus.ACTIVE) {
            if (latest.getStatus() == CoachApplicationStatus.REJECTED) {
                Instant cooldownEnd = latest.getReviewedAt() == null
                    ? now
                    : latest.getReviewedAt().plus(REJECTION_COOLDOWN);
                if (now.isBefore(cooldownEnd)) {
                    nextEligibleAt = cooldownEnd;
                    canSubmit = false;
                } else {
                    canSubmit = true;
                }
            }
        }
        return new ApplicantStatusResponse(true, canSubmit, nextEligibleAt, toResponse(latest, user));
    }

    @Transactional(readOnly = true)
    public AdminCoachApplicationPageResponse listAdminApplications(
        CoachApplicationStatus status,
        String q,
        int page,
        int size
    ) {
        int safePage = Math.max(0, page);
        int safeSize = Math.min(Math.max(1, size), 100);
        String query = (q == null || q.isBlank()) ? null : q.trim();
        Page<CoachApplicationEntity> result = applicationRepository.searchApplications(
            status,
            query,
            PageRequest.of(safePage, safeSize)
        );
        List<CoachApplicationResponse> items = toResponses(result.getContent());
        return new AdminCoachApplicationPageResponse(
            items,
            result.getNumber(),
            result.getSize(),
            result.getTotalElements(),
            result.getTotalPages()
        );
    }

    @Transactional(readOnly = true)
    public CoachApplicationResponse getAdminApplicationDetail(Long applicationId) {
        CoachApplicationEntity app = applicationRepository.findById(applicationId)
            .orElseThrow(CoachApplicationService::applicationNotFound);
        UserEntity applicant = userRepository.findById(app.getUserId())
            .orElseThrow(CoachApplicationService::applicationNotFound);
        return toResponse(app, applicant);
    }

    /**
     * Secure CLIENT -> COACH promotion (ADJ-CR4-02, CR004-OD-02, ADJ-CR4-03, ADJ-CR4-04):
     * Deterministic lock order: users(applicantId) FIRST, coach_applications(applicationId) SECOND.
     */
    @Transactional
    public CoachApplicationResponse approveApplication(
        Long applicationId,
        ApproveCoachApplicationRequest req,
        CurrentUserPrincipal adminPrincipal,
        String requestId
    ) {
        Long applicantUserId = applicationRepository.findUserIdById(applicationId)
            .orElseThrow(CoachApplicationService::applicationNotFound);

        // Lock users(applicantId) FIRST to serialize cleanly with AssignmentService.acceptAssignment
        UserEntity applicant = userRepository.findByIdForUpdate(applicantUserId)
            .orElseThrow(CoachApplicationService::applicationNotFound);
        CoachApplicationEntity app = applicationRepository.findByIdForUpdate(applicationId)
            .orElseThrow(CoachApplicationService::applicationNotFound);

        if (app.getStatus() != CoachApplicationStatus.PENDING_REVIEW) {
            throw alreadyReviewed();
        }
        if (applicant.getAccountStatus() != AccountStatus.ACTIVE) {
            throw new AuthException(
                HttpStatus.CONFLICT,
                "APPLICANT_NOT_ACTIVE",
                "Không thể phê duyệt vì tài khoản ứng viên hiện không ở trạng thái hoạt động."
            );
        }
        if (applicant.getRole() != Role.CLIENT) {
            throw new AuthException(
                HttpStatus.CONFLICT,
                "INVALID_APPLICANT_ROLE",
                "Tài khoản ứng viên không còn ở vai trò Khách hàng hợp lệ để nâng cấp."
            );
        }

        // CR004-OD-02 & ADJ-CR4-02: block both ACTIVE and PROPOSED Client-side assignments (fail-closed)
        if (assignmentRepository.existsByClientIdAndStatus(applicant.getId(), AssignmentStatus.ACTIVE)) {
            throw new AuthException(
                HttpStatus.CONFLICT,
                "CLIENT_HAS_ACTIVE_COACH_ASSIGNMENT",
                "Không thể nâng cấp lên Huấn luyện viên khi ứng viên vẫn đang có phân công đồng hành hoạt động với một Huấn luyện viên khác."
            );
        }
        if (assignmentRepository.existsByClientIdAndStatus(applicant.getId(), AssignmentStatus.PROPOSED)) {
            throw new AuthException(
                HttpStatus.CONFLICT,
                "CLIENT_HAS_PENDING_COACH_ASSIGNMENT",
                "Ứng viên đang có đề xuất phân công chờ xử lý. Vui lòng hoàn tất hoặc kết thúc đề xuất đó trước khi phê duyệt nâng cấp."
            );
        }

        Instant now = nowSeconds();
        // Promote role while preserving all personal data & audit history (ADJ-CR4-04)
        applicant.setRole(Role.COACH);
        applicant.setUpdatedAt(now);
        userRepository.saveAndFlush(applicant);

        CoachProfileEntity profile = coachProfileRepository.findById(applicant.getId())
            .orElseGet(CoachProfileEntity::new);
        profile.setUserId(applicant.getId());
        profile.setProfessionalCategory(app.getProfessionalCategory());
        profile.setBio(app.getBio());
        profile.setNonMedicalScopeAcknowledged(true);
        profile.setAcknowledgedAt(now);
        profile.setUpdatedAt(now);
        coachProfileRepository.saveAndFlush(profile);

        app.setStatus(CoachApplicationStatus.APPROVED);
        app.setReviewedByAdminId(adminPrincipal.userId());
        app.setReviewedAt(now);
        app.setReviewNote(normalizeOptional(req == null ? null : req.reviewNote()));
        CoachApplicationEntity saved = applicationRepository.saveAndFlush(app);

        // Invalidate existing CLIENT refresh sessions so Coach privileges require fresh login (ADJ-CR4-02)
        refreshTokenRepository.revokeAllForUser(applicant.getId(), now);

        auditLogService.record(
            adminPrincipal.userId(),
            adminPrincipal.role(),
            "COACH_APPLICATION_APPROVED",
            AUDIT_TARGET_TYPE,
            String.valueOf(saved.getId()),
            requestId,
            now
        );

        // Same-transaction notification (ADJ-CR4-03)
        notificationService.createInCurrentTransaction(
            applicant.getId(),
            NotificationEventType.COACH_APPLICATION_APPROVED,
            AUDIT_TARGET_TYPE,
            String.valueOf(saved.getId()),
            "COACH_APP_APPROVED:" + saved.getId(),
            "Đơn đăng ký Huấn luyện viên đã được phê duyệt",
            "Chúc mừng! Đơn đăng ký Huấn luyện viên của bạn đã được phê duyệt. Vui lòng đăng nhập lại để truy cập Không gian Huấn luyện viên.",
            now
        );

        return toResponse(saved, applicant);
    }

    @Transactional
    public CoachApplicationResponse rejectApplication(
        Long applicationId,
        RejectCoachApplicationRequest req,
        CurrentUserPrincipal adminPrincipal,
        String requestId
    ) {
        Long applicantUserId = applicationRepository.findUserIdById(applicationId)
            .orElseThrow(CoachApplicationService::applicationNotFound);

        UserEntity applicant = userRepository.findByIdForUpdate(applicantUserId)
            .orElseThrow(CoachApplicationService::applicationNotFound);
        CoachApplicationEntity app = applicationRepository.findByIdForUpdate(applicationId)
            .orElseThrow(CoachApplicationService::applicationNotFound);

        if (app.getStatus() != CoachApplicationStatus.PENDING_REVIEW) {
            throw alreadyReviewed();
        }

        Instant now = nowSeconds();
        String reason = req.rejectionReason().trim();
        app.setStatus(CoachApplicationStatus.REJECTED);
        app.setReviewedByAdminId(adminPrincipal.userId());
        app.setReviewedAt(now);
        app.setRejectionReason(reason);
        CoachApplicationEntity saved = applicationRepository.saveAndFlush(app);

        auditLogService.record(
            adminPrincipal.userId(),
            adminPrincipal.role(),
            "COACH_APPLICATION_REJECTED",
            AUDIT_TARGET_TYPE,
            String.valueOf(saved.getId()),
            requestId,
            now
        );

        // Same-transaction notification (ADJ-CR4-03)
        notificationService.createInCurrentTransaction(
            applicant.getId(),
            NotificationEventType.COACH_APPLICATION_REJECTED,
            AUDIT_TARGET_TYPE,
            String.valueOf(saved.getId()),
            "COACH_APP_REJECTED:" + saved.getId(),
            "Đơn đăng ký Huấn luyện viên chưa được phê duyệt",
            "Đơn của bạn chưa được phê duyệt. Lý do: " + reason + ". Bạn có thể nộp lại sau 24 giờ.",
            now
        );

        return toResponse(saved, applicant);
    }

    private CoachApplicationEntity createPendingApplication(
        Long userId,
        vn.healthmate.api.admin.ProfessionalCategory category,
        String bio,
        String qualificationsSummary,
        Instant now
    ) {
        CoachApplicationEntity app = new CoachApplicationEntity();
        app.setUserId(userId);
        app.setStatus(CoachApplicationStatus.PENDING_REVIEW);
        app.setProfessionalCategory(category);
        app.setBio(normalizeOptional(bio));
        app.setQualificationsSummary(qualificationsSummary.trim());
        app.setNonMedicalScopeAcknowledged(true);
        app.setSubmittedAt(now);
        try {
            return applicationRepository.saveAndFlush(app);
        } catch (DataIntegrityViolationException ex) {
            throw pendingAlreadyExists();
        }
    }

    private void notifyActiveAdminsNewApplication(CoachApplicationEntity app, String applicantName, Instant now) {
        List<UserEntity> activeAdmins = userRepository.findByRoleAndAccountStatus(Role.ADMIN, AccountStatus.ACTIVE);
        String label = (applicantName == null || applicantName.isBlank()) ? "Ứng viên mới" : applicantName;
        for (UserEntity admin : activeAdmins) {
            notificationService.createInCurrentTransaction(
                admin.getId(),
                NotificationEventType.COACH_APPLICATION_SUBMITTED,
                AUDIT_TARGET_TYPE,
                String.valueOf(app.getId()),
                "COACH_APP_SUBMITTED:" + app.getId(),
                "Có đơn đăng ký Huấn luyện viên mới",
                label + " vừa nộp đơn đăng ký Huấn luyện viên và đang chờ Quản trị viên xét duyệt.",
                now
            );
        }
    }

    private List<CoachApplicationResponse> toResponses(List<CoachApplicationEntity> entities) {
        if (entities.isEmpty()) {
            return List.of();
        }
        Set<Long> userIds = new HashSet<>();
        for (CoachApplicationEntity a : entities) {
            userIds.add(a.getUserId());
        }
        Map<Long, UserEntity> usersById = new HashMap<>();
        for (UserEntity u : userRepository.findAllById(userIds)) {
            usersById.put(u.getId(), u);
        }
        return entities.stream().map(a -> toResponse(a, usersById.get(a.getUserId()))).toList();
    }

    private CoachApplicationResponse toResponse(CoachApplicationEntity app, UserEntity applicant) {
        return new CoachApplicationResponse(
            app.getId(),
            app.getUserId(),
            applicant == null ? null : applicant.getEmail(),
            applicant == null ? null : applicant.getDisplayName(),
            applicant == null ? AccountStatus.ACTIVE : applicant.getAccountStatus(),
            app.getStatus(),
            app.getProfessionalCategory(),
            app.getBio(),
            app.getQualificationsSummary(),
            app.isNonMedicalScopeAcknowledged(),
            app.getSubmittedAt(),
            app.getReviewedByAdminId(),
            app.getReviewedAt(),
            app.getReviewNote(),
            app.getRejectionReason()
        );
    }

    private Instant nowSeconds() {
        return clock.instant().truncatedTo(ChronoUnit.SECONDS);
    }

    private static String normalizeOptional(String s) {
        if (s == null) return null;
        String trimmed = s.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

    private static AuthException applicationNotFound() {
        return new AuthException(
            HttpStatus.NOT_FOUND,
            "APPLICATION_NOT_FOUND",
            "Không tìm thấy đơn đăng ký Huấn luyện viên."
        );
    }

    private static AuthException pendingAlreadyExists() {
        return new AuthException(
            HttpStatus.CONFLICT,
            "COACH_APPLICATION_ALREADY_PENDING",
            "Bạn đang có một đơn đăng ký Huấn luyện viên chờ xét duyệt."
        );
    }

    private static AuthException alreadyReviewed() {
        return new AuthException(
            HttpStatus.CONFLICT,
            "APPLICATION_ALREADY_REVIEWED",
            "Đơn đăng ký này đã được xét duyệt trước đó."
        );
    }
}
