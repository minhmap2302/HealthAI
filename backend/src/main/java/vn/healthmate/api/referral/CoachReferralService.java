package vn.healthmate.api.referral;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Base64;
import java.util.HexFormat;
import java.util.List;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import vn.healthmate.api.admin.AuditLogService;
import vn.healthmate.api.admin.CoachProfileEntity;
import vn.healthmate.api.admin.CoachProfileRepository;
import vn.healthmate.api.admin.ProfessionalCategory;
import vn.healthmate.api.assignment.AssignmentSource;
import vn.healthmate.api.assignment.AssignmentStatus;
import vn.healthmate.api.assignment.CoachAssignmentEntity;
import vn.healthmate.api.assignment.CoachAssignmentRepository;
import vn.healthmate.api.auth.AccountStatus;
import vn.healthmate.api.auth.AuthException;
import vn.healthmate.api.auth.CurrentUserPrincipal;
import vn.healthmate.api.auth.LoginRateLimiter;
import vn.healthmate.api.auth.Role;
import vn.healthmate.api.auth.UserEntity;
import vn.healthmate.api.auth.UserRepository;
import vn.healthmate.api.referral.ReferralDtos.CoachReferralPageResponse;
import vn.healthmate.api.referral.ReferralDtos.CreateReferralRequest;
import vn.healthmate.api.referral.ReferralDtos.CreateReferralResponse;
import vn.healthmate.api.referral.ReferralDtos.RedeemReferralRequest;
import vn.healthmate.api.referral.ReferralDtos.RedeemReferralResponse;
import vn.healthmate.api.referral.ReferralDtos.ReferralSummaryItem;
import vn.healthmate.api.referral.ReferralDtos.ReferralValidationResponse;

@Service
public class CoachReferralService {

    public static final int MAX_ACTIVE_REFERRALS_PER_COACH = 20;
    private static final int DEFAULT_EXPIRES_HOURS = 72;
    private static final SecureRandom SECURE_RANDOM = new SecureRandom();
    private static final String AUDIT_TARGET_REFERRAL = "COACH_REFERRAL";
    private static final String AUDIT_TARGET_ASSIGNMENT = "COACH_ASSIGNMENT";

    private final CoachReferralInvitationRepository referralRepository;
    private final CoachAssignmentRepository assignmentRepository;
    private final UserRepository userRepository;
    private final CoachProfileRepository coachProfileRepository;
    private final AuditLogService auditLogService;
    private final LoginRateLimiter loginRateLimiter;
    private final Clock clock;

    public CoachReferralService(
        CoachReferralInvitationRepository referralRepository,
        CoachAssignmentRepository assignmentRepository,
        UserRepository userRepository,
        CoachProfileRepository coachProfileRepository,
        AuditLogService auditLogService,
        LoginRateLimiter loginRateLimiter,
        Clock clock
    ) {
        this.referralRepository = referralRepository;
        this.assignmentRepository = assignmentRepository;
        this.userRepository = userRepository;
        this.coachProfileRepository = coachProfileRepository;
        this.auditLogService = auditLogService;
        this.loginRateLimiter = loginRateLimiter;
        this.clock = clock;
    }

    @Transactional
    public CreateReferralResponse createReferral(
        CreateReferralRequest req,
        CurrentUserPrincipal coachPrincipal,
        String requestId
    ) {
        UserEntity coach = userRepository.findByIdForUpdate(coachPrincipal.userId())
            .filter(u -> u.getRole() == Role.COACH && u.getAccountStatus() == AccountStatus.ACTIVE)
            .orElseThrow(() -> new AuthException(
                HttpStatus.FORBIDDEN,
                "FORBIDDEN",
                "Chỉ Huấn luyện viên đang hoạt động mới có thể tạo mã giới thiệu."
            ));

        Instant now = nowSeconds();
        long activeCount = referralRepository.countCurrentlyActiveByCoachId(coach.getId(), now);
        if (activeCount >= MAX_ACTIVE_REFERRALS_PER_COACH) {
            throw new AuthException(
                HttpStatus.TOO_MANY_REQUESTS,
                "REFERRAL_ACTIVE_LIMIT_REACHED",
                "Bạn đã đạt giới hạn tối đa 20 mã giới thiệu đang hoạt động. Vui lòng thu hồi mã không dùng trước khi tạo mới."
            );
        }

        int hours = (req == null || req.expiresInHours() == null) ? DEFAULT_EXPIRES_HOURS : req.expiresInHours();
        Instant expiresAt = now.plus(Duration.ofHours(hours));
        String rawToken = generate256BitToken();
        String tokenHash = sha256Hex(rawToken);
        String codeHint = "..." + rawToken.substring(Math.max(0, rawToken.length() - 4));

        CoachReferralInvitationEntity entity = new CoachReferralInvitationEntity();
        entity.setCoachId(coach.getId());
        entity.setTokenHash(tokenHash);
        entity.setCodeHint(codeHint);
        entity.setNote(normalizeNote(req == null ? null : req.note()));
        entity.setStatus(ReferralStatus.ACTIVE);
        entity.setExpiresAt(expiresAt);
        entity.setCreatedAt(now);
        CoachReferralInvitationEntity saved = referralRepository.saveAndFlush(entity);

        auditLogService.record(
            coach.getId(),
            coachPrincipal.role(),
            "REFERRAL_CREATED",
            AUDIT_TARGET_REFERRAL,
            String.valueOf(saved.getId()),
            requestId,
            now
        );

        return new CreateReferralResponse(
            saved.getId(),
            saved.getStatus(),
            saved.getCodeHint(),
            saved.getNote(),
            saved.getExpiresAt(),
            saved.getCreatedAt(),
            rawToken,
            "/register?ref=" + rawToken
        );
    }

    @Transactional(readOnly = true)
    public CoachReferralPageResponse listCoachReferrals(
        CurrentUserPrincipal coachPrincipal,
        ReferralStatus status,
        int page,
        int size
    ) {
        int safePage = Math.max(0, page);
        int safeSize = Math.min(Math.max(1, size), 100);
        Instant now = nowSeconds();
        Page<CoachReferralInvitationEntity> result = referralRepository.findCoachReferrals(
            coachPrincipal.userId(),
            status,
            now,
            PageRequest.of(safePage, safeSize)
        );
        int activeCount = (int) referralRepository.countCurrentlyActiveByCoachId(coachPrincipal.userId(), now);
        List<ReferralSummaryItem> items = result.getContent().stream()
            .map(r -> toSummary(r, now))
            .toList();
        return new CoachReferralPageResponse(
            items,
            result.getNumber(),
            result.getSize(),
            result.getTotalElements(),
            result.getTotalPages(),
            activeCount,
            MAX_ACTIVE_REFERRALS_PER_COACH
        );
    }

    @Transactional
    public ReferralSummaryItem revokeReferral(
        Long referralId,
        CurrentUserPrincipal coachPrincipal,
        String requestId
    ) {
        CoachReferralInvitationEntity entity = referralRepository.findByIdForUpdate(referralId)
            .orElseThrow(() -> new AuthException(
                HttpStatus.NOT_FOUND,
                "REFERRAL_NOT_FOUND",
                "Không tìm thấy mã giới thiệu được yêu cầu."
            ));
        if (!entity.getCoachId().equals(coachPrincipal.userId())) {
            throw new AuthException(
                HttpStatus.FORBIDDEN,
                "FORBIDDEN",
                "Bạn không có quyền thu hồi mã giới thiệu này."
            );
        }

        Instant now = nowSeconds();
        if (entity.getStatus() != ReferralStatus.ACTIVE || !entity.getExpiresAt().isAfter(now)) {
            throw new AuthException(
                HttpStatus.CONFLICT,
                "REFERRAL_NOT_REVOCABLE",
                "Chỉ có thể thu hồi mã giới thiệu đang hoạt động và chưa được sử dụng."
            );
        }

        entity.setStatus(ReferralStatus.REVOKED);
        entity.setRevokedAt(now);
        CoachReferralInvitationEntity saved = referralRepository.saveAndFlush(entity);

        auditLogService.record(
            coachPrincipal.userId(),
            coachPrincipal.role(),
            "REFERRAL_REVOKED",
            AUDIT_TARGET_REFERRAL,
            String.valueOf(saved.getId()),
            requestId,
            now
        );

        return toSummary(saved, now);
    }

    @Transactional(readOnly = true)
    public ReferralValidationResponse validatePublicToken(String rawToken, String clientIp) {
        String rateKey = "ref-val|" + (clientIp == null ? "unknown" : clientIp);
        if (loginRateLimiter.isBlocked(rateKey)) {
            throw new AuthException(
                HttpStatus.TOO_MANY_REQUESTS,
                "RATE_LIMIT_EXCEEDED",
                "Bạn đã kiểm tra mã giới thiệu quá nhiều lần. Vui lòng thử lại sau ít phút."
            );
        }

        if (rawToken == null || rawToken.trim().length() < 16) {
            loginRateLimiter.recordFailure(rateKey);
            throw referralInvalidOrExpired();
        }

        Instant now = nowSeconds();
        String hash = sha256Hex(rawToken.trim());
        CoachReferralInvitationEntity invitation = referralRepository.findByTokenHash(hash).orElse(null);
        if (invitation == null || !isRedeemable(invitation, now)) {
            loginRateLimiter.recordFailure(rateKey);
            throw referralInvalidOrExpired();
        }

        UserEntity coach = userRepository.findById(invitation.getCoachId())
            .filter(u -> u.getRole() == Role.COACH && u.getAccountStatus() == AccountStatus.ACTIVE)
            .orElse(null);
        if (coach == null) {
            loginRateLimiter.recordFailure(rateKey);
            throw referralInvalidOrExpired();
        }

        ProfessionalCategory category = coachProfileRepository.findById(coach.getId())
            .map(CoachProfileEntity::getProfessionalCategory)
            .orElse(ProfessionalCategory.PERSONAL_TRAINER);

        return new ReferralValidationResponse(
            true,
            coach.getDisplayName() == null ? "Huấn luyện viên CaloViet" : coach.getDisplayName(),
            category,
            invitation.getExpiresAt()
        );
    }

    @Transactional
    public RedeemReferralResponse redeemForExistingClient(
        RedeemReferralRequest req,
        CurrentUserPrincipal clientPrincipal,
        String requestId
    ) {
        String rateKey = "ref-redeem|" + clientPrincipal.userId();
        if (loginRateLimiter.isBlocked(rateKey)) {
            throw new AuthException(
                HttpStatus.TOO_MANY_REQUESTS,
                "RATE_LIMIT_EXCEEDED",
                "Bạn đã thử đổi mã giới thiệu quá nhiều lần. Vui lòng thử lại sau ít phút."
            );
        }

        // Deterministic lock order: users(clientId) FIRST, coach_referral_invitations SECOND
        UserEntity client = userRepository.findByIdForUpdate(clientPrincipal.userId())
            .filter(u -> u.getRole() == Role.CLIENT && u.getAccountStatus() == AccountStatus.ACTIVE)
            .orElseThrow(() -> new AuthException(
                HttpStatus.FORBIDDEN,
                "FORBIDDEN",
                "Chỉ tài khoản Khách hàng đang hoạt động mới có thể đổi mã giới thiệu."
            ));

        if (assignmentRepository.existsByClientIdAndStatus(client.getId(), AssignmentStatus.ACTIVE)) {
            throw new AuthException(
                HttpStatus.CONFLICT,
                "ACTIVE_COACH_ALREADY_EXISTS",
                "Bạn hiện đã có Huấn luyện viên đang đồng hành. Vui lòng kết thúc phân công hiện tại trước khi dùng mã giới thiệu mới."
            );
        }

        Instant now = nowSeconds();
        String hash = sha256Hex(req.referralToken().trim());
        CoachReferralInvitationEntity invitation = referralRepository.findByTokenHashForUpdate(hash).orElse(null);
        if (invitation == null || !isRedeemable(invitation, now)) {
            loginRateLimiter.recordFailure(rateKey);
            throw referralInvalidOrExpired();
        }

        UserEntity coach = userRepository.findById(invitation.getCoachId())
            .filter(u -> u.getRole() == Role.COACH && u.getAccountStatus() == AccountStatus.ACTIVE)
            .orElse(null);
        if (coach == null) {
            loginRateLimiter.recordFailure(rateKey);
            throw referralInvalidOrExpired();
        }

        if (assignmentRepository.existsByCoachIdAndClientIdAndStatus(
            coach.getId(),
            client.getId(),
            AssignmentStatus.PROPOSED
        )) {
            throw new AuthException(
                HttpStatus.CONFLICT,
                "DUPLICATE_PROPOSED_ASSIGNMENT",
                "Bạn đã có một đề xuất phân công đang chờ xác nhận với Huấn luyện viên này."
            );
        }

        CoachAssignmentEntity assignment = consumeAndCreateProposedAssignment(
            invitation,
            coach,
            client,
            requestId,
            now
        );

        ProfessionalCategory category = coachProfileRepository.findById(coach.getId())
            .map(CoachProfileEntity::getProfessionalCategory)
            .orElse(null);

        return new RedeemReferralResponse(
            assignment.getId(),
            assignment.getStatus().name(),
            AssignmentSource.COACH_REFERRAL,
            coach.getDisplayName(),
            category,
            false,
            "Đã áp dụng mã giới thiệu và tạo đề xuất đồng hành. Vui lòng xác nhận phân công và tự chọn bật quyền chia sẻ dữ liệu khi sẵn sàng."
        );
    }

    /**
     * Atomic redemption called inside AuthService.register transaction (ADJ-CR4-05).
     * Any failure throws AuthException(410) causing the entire registration transaction to roll back.
     */
    @Transactional(propagation = Propagation.MANDATORY)
    public Long redeemInsideNewClientRegistration(
        UserEntity savedNewClient,
        String rawToken,
        String requestId,
        Instant now
    ) {
        if (rawToken == null || rawToken.trim().length() < 16) {
            throw referralInvalidOrExpired();
        }
        String hash = sha256Hex(rawToken.trim());
        CoachReferralInvitationEntity invitation = referralRepository.findByTokenHashForUpdate(hash).orElse(null);
        if (invitation == null || !isRedeemable(invitation, now)) {
            throw referralInvalidOrExpired();
        }

        UserEntity coach = userRepository.findById(invitation.getCoachId())
            .filter(u -> u.getRole() == Role.COACH && u.getAccountStatus() == AccountStatus.ACTIVE)
            .orElse(null);
        if (coach == null) {
            throw referralInvalidOrExpired();
        }

        CoachAssignmentEntity assignment = consumeAndCreateProposedAssignment(
            invitation,
            coach,
            savedNewClient,
            requestId,
            now
        );
        return assignment.getId();
    }

    private CoachAssignmentEntity consumeAndCreateProposedAssignment(
        CoachReferralInvitationEntity invitation,
        UserEntity coach,
        UserEntity client,
        String requestId,
        Instant now
    ) {
        invitation.setStatus(ReferralStatus.USED);
        invitation.setUsedAt(now);
        invitation.setUsedByClientId(client.getId());
        referralRepository.saveAndFlush(invitation);

        CoachAssignmentEntity assignment = new CoachAssignmentEntity();
        assignment.setCoachId(coach.getId());
        assignment.setClientId(client.getId());
        assignment.setAssignedByAdminId(null);
        assignment.setAssignmentSource(AssignmentSource.COACH_REFERRAL);
        assignment.setReferralInvitationId(invitation.getId());
        assignment.setStatus(AssignmentStatus.PROPOSED);
        assignment.setProposedAt(now);

        CoachAssignmentEntity saved;
        try {
            saved = assignmentRepository.saveAndFlush(assignment);
        } catch (DataIntegrityViolationException ex) {
            throw referralInvalidOrExpired();
        }

        auditLogService.record(
            client.getId(),
            Role.CLIENT.name(),
            "REFERRAL_REDEEMED",
            AUDIT_TARGET_REFERRAL,
            String.valueOf(invitation.getId()),
            requestId,
            now
        );
        auditLogService.record(
            client.getId(),
            Role.CLIENT.name(),
            "ASSIGNMENT_PROPOSED",
            AUDIT_TARGET_ASSIGNMENT,
            String.valueOf(saved.getId()),
            requestId,
            now
        );
        return saved;
    }

    private static boolean isRedeemable(CoachReferralInvitationEntity invitation, Instant now) {
        return invitation.getStatus() == ReferralStatus.ACTIVE
            && invitation.getUsedAt() == null
            && invitation.getRevokedAt() == null
            && invitation.getExpiresAt().isAfter(now);
    }

    private static ReferralSummaryItem toSummary(CoachReferralInvitationEntity e, Instant now) {
        ReferralStatus effectiveStatus = e.getStatus();
        if (effectiveStatus == ReferralStatus.ACTIVE && !e.getExpiresAt().isAfter(now)) {
            effectiveStatus = ReferralStatus.EXPIRED;
        }
        return new ReferralSummaryItem(
            e.getId(),
            effectiveStatus,
            e.getCodeHint(),
            e.getNote(),
            e.getExpiresAt(),
            e.getUsedAt(),
            e.getRevokedAt(),
            e.getCreatedAt()
        );
    }

    private Instant nowSeconds() {
        return clock.instant().truncatedTo(ChronoUnit.SECONDS);
    }

    private static String generate256BitToken() {
        byte[] bytes = new byte[32];
        SECURE_RANDOM.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    public static String sha256Hex(String value) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hashed = digest.digest(value.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(hashed);
        } catch (NoSuchAlgorithmException ex) {
            throw new IllegalStateException("SHA-256 unavailable", ex);
        }
    }

    private static String normalizeNote(String note) {
        if (note == null) return null;
        String trimmed = note.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

    private static AuthException referralInvalidOrExpired() {
        return new AuthException(
            HttpStatus.GONE,
            "REFERRAL_INVALID_OR_EXPIRED",
            "Mã giới thiệu không hợp lệ, đã hết hạn, đã bị thu hồi hoặc đã được sử dụng."
        );
    }
}
