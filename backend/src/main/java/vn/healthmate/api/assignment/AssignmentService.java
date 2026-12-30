package vn.healthmate.api.assignment;

import java.time.Clock;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import vn.healthmate.api.admin.AuditLogService;
import vn.healthmate.api.admin.CoachProfileEntity;
import vn.healthmate.api.admin.CoachProfileRepository;
import vn.healthmate.api.admin.ProfessionalCategory;
import vn.healthmate.api.assignment.AssignmentDtos.AdminAssignmentPageResponse;
import vn.healthmate.api.assignment.AssignmentDtos.AssignmentConsentUpdateRequest;
import vn.healthmate.api.assignment.AssignmentDtos.AssignmentResponse;
import vn.healthmate.api.assignment.AssignmentDtos.AuthorizedCoachClientItem;
import vn.healthmate.api.assignment.AssignmentDtos.AuthorizedCoachClientListResponse;
import vn.healthmate.api.assignment.AssignmentDtos.ClientAssignmentsResponse;
import vn.healthmate.api.assignment.AssignmentDtos.CoachClientAccessCheckResponse;
import vn.healthmate.api.assignment.AssignmentDtos.ConsentHistoryResponse;
import vn.healthmate.api.assignment.AssignmentDtos.ConsentRecordItem;
import vn.healthmate.api.assignment.AssignmentDtos.DeclineAssignmentRequest;
import vn.healthmate.api.assignment.AssignmentDtos.EndAssignmentRequest;
import vn.healthmate.api.assignment.AssignmentDtos.ProposeAssignmentRequest;
import vn.healthmate.api.auth.AccountStatus;
import vn.healthmate.api.auth.AuthException;
import vn.healthmate.api.auth.ConsentPurpose;
import vn.healthmate.api.auth.ConsentRecordEntity;
import vn.healthmate.api.auth.ConsentRecordRepository;
import vn.healthmate.api.auth.CurrentUserPrincipal;
import vn.healthmate.api.auth.Role;
import vn.healthmate.api.auth.UserEntity;
import vn.healthmate.api.auth.UserRepository;

@Service
public class AssignmentService {

    private static final String AUDIT_TARGET_TYPE = "COACH_ASSIGNMENT";

    private final CoachAssignmentRepository assignmentRepository;
    private final UserRepository userRepository;
    private final CoachProfileRepository coachProfileRepository;
    private final ConsentRecordRepository consentRecordRepository;
    private final AuditLogService auditLogService;
    private final CoachAccessPolicy coachAccessPolicy;
    private final Clock clock;

    public AssignmentService(
        CoachAssignmentRepository assignmentRepository,
        UserRepository userRepository,
        CoachProfileRepository coachProfileRepository,
        ConsentRecordRepository consentRecordRepository,
        AuditLogService auditLogService,
        CoachAccessPolicy coachAccessPolicy,
        Clock clock
    ) {
        this.assignmentRepository = assignmentRepository;
        this.userRepository = userRepository;
        this.coachProfileRepository = coachProfileRepository;
        this.consentRecordRepository = consentRecordRepository;
        this.auditLogService = auditLogService;
        this.coachAccessPolicy = coachAccessPolicy;
        this.clock = clock;
    }

    @Transactional(readOnly = true)
    public AdminAssignmentPageResponse listAdminAssignments(
        AssignmentStatus status,
        Long coachId,
        Long clientId,
        int page,
        int size
    ) {
        int safePage = Math.max(0, page);
        int safeSize = Math.min(Math.max(1, size), 100);
        Page<CoachAssignmentEntity> result = assignmentRepository.searchAssignments(
            status,
            coachId,
            clientId,
            PageRequest.of(safePage, safeSize)
        );
        List<AssignmentResponse> items = toResponses(result.getContent());
        return new AdminAssignmentPageResponse(
            items,
            result.getNumber(),
            result.getSize(),
            result.getTotalElements(),
            result.getTotalPages()
        );
    }

    @Transactional
    public AssignmentResponse proposeAssignment(
        ProposeAssignmentRequest req,
        CurrentUserPrincipal adminPrincipal,
        String requestId
    ) {
        if (Boolean.TRUE.equals(req.replaceActive())) {
            throw new AuthException(
                HttpStatus.CONFLICT,
                "DIRECT_REASSIGNMENT_DEFERRED",
                "Tính năng chuyển đổi Huấn luyện viên trực tiếp hiện chưa được mở. Vui lòng kết thúc phân công đang hoạt động trước khi tạo đề xuất mới."
            );
        }
        if (req.coachId().equals(req.clientId())) {
            throw invalidParticipants();
        }

        UserEntity client = userRepository.findByIdForUpdate(req.clientId())
            .orElseThrow(AssignmentService::userNotFound);
        UserEntity coach = userRepository.findById(req.coachId())
            .orElseThrow(AssignmentService::userNotFound);

        if (coach.getRole() != Role.COACH || coach.getAccountStatus() != AccountStatus.ACTIVE) {
            throw invalidParticipants();
        }
        if (client.getRole() != Role.CLIENT || client.getAccountStatus() != AccountStatus.ACTIVE) {
            throw invalidParticipants();
        }

        if (assignmentRepository.existsByClientIdAndStatus(client.getId(), AssignmentStatus.ACTIVE)) {
            throw activeCoachAlreadyExists();
        }
        if (assignmentRepository.existsByCoachIdAndClientIdAndStatus(
            coach.getId(),
            client.getId(),
            AssignmentStatus.PROPOSED
        )) {
            throw new AuthException(
                HttpStatus.CONFLICT,
                "DUPLICATE_PROPOSED_ASSIGNMENT",
                "Đã tồn tại một đề xuất phân công đang chờ xác nhận giữa Huấn luyện viên và Khách hàng này."
            );
        }

        Instant now = nowSeconds();
        CoachAssignmentEntity assignment = new CoachAssignmentEntity();
        assignment.setCoachId(coach.getId());
        assignment.setClientId(client.getId());
        assignment.setAssignedByAdminId(adminPrincipal.userId());
        assignment.setStatus(AssignmentStatus.PROPOSED);
        assignment.setProposedAt(now);
        CoachAssignmentEntity saved = assignmentRepository.saveAndFlush(assignment);

        auditLogService.record(
            adminPrincipal.userId(),
            adminPrincipal.role(),
            "ASSIGNMENT_PROPOSED",
            AUDIT_TARGET_TYPE,
            String.valueOf(saved.getId()),
            requestId,
            now
        );

        return toSingleResponse(saved);
    }

    @Transactional
    public AssignmentResponse endAssignmentByAdmin(
        Long assignmentId,
        EndAssignmentRequest req,
        CurrentUserPrincipal adminPrincipal,
        String requestId
    ) {
        CoachAssignmentEntity existing = assignmentRepository.findById(assignmentId)
            .orElseThrow(AssignmentService::assignmentNotFound);
        userRepository.findByIdForUpdate(existing.getClientId());

        CoachAssignmentEntity assignment = assignmentRepository.findById(assignmentId)
            .orElseThrow(AssignmentService::assignmentNotFound);
        if (assignment.getStatus() != AssignmentStatus.PROPOSED && assignment.getStatus() != AssignmentStatus.ACTIVE) {
            throw invalidTransition();
        }

        Instant now = nowSeconds();
        assignment.setStatus(AssignmentStatus.ENDED);
        assignment.setEndedAt(now);
        assignment.setEndReason(normalizeReason(req == null ? null : req.reason()));
        CoachAssignmentEntity saved = assignmentRepository.saveAndFlush(assignment);

        int revokedCount = revokeActiveSharingConsents(saved.getClientId(), saved.getId(), now);
        if (revokedCount > 0) {
            auditLogService.record(
                adminPrincipal.userId(),
                adminPrincipal.role(),
                "COACH_CONSENT_REVOKED",
                AUDIT_TARGET_TYPE,
                String.valueOf(saved.getId()),
                requestId,
                now
            );
        }
        auditLogService.record(
            adminPrincipal.userId(),
            adminPrincipal.role(),
            "ASSIGNMENT_ENDED",
            AUDIT_TARGET_TYPE,
            String.valueOf(saved.getId()),
            requestId,
            now
        );

        return toSingleResponse(saved);
    }

    @Transactional(readOnly = true)
    public ClientAssignmentsResponse getClientAssignments(CurrentUserPrincipal clientPrincipal) {
        List<CoachAssignmentEntity> all = assignmentRepository
            .findByClientIdOrderByProposedAtDescIdDesc(clientPrincipal.userId());
        List<AssignmentResponse> responses = toResponses(all);

        AssignmentResponse active = null;
        List<AssignmentResponse> pending = new ArrayList<>();
        List<AssignmentResponse> historical = new ArrayList<>();
        for (AssignmentResponse item : responses) {
            if (item.status() == AssignmentStatus.ACTIVE && active == null) {
                active = item;
            } else if (item.status() == AssignmentStatus.PROPOSED) {
                pending.add(item);
            } else {
                historical.add(item);
            }
        }
        String businessState = active != null ? "CLIENT_ASSIGNED" : "CLIENT_INDEPENDENT";
        return new ClientAssignmentsResponse(businessState, active, pending, historical);
    }

    @Transactional
    public AssignmentResponse acceptAssignment(
        Long assignmentId,
        CurrentUserPrincipal clientPrincipal,
        String requestId
    ) {
        Long clientId = clientPrincipal.userId();
        userRepository.findByIdForUpdate(clientId);

        CoachAssignmentEntity assignment = assignmentRepository.findById(assignmentId)
            .orElseThrow(AssignmentService::assignmentNotFound);
        if (!assignment.getClientId().equals(clientId)) {
            throw forbiddenAssignmentAction();
        }
        if (assignment.getStatus() != AssignmentStatus.PROPOSED) {
            throw invalidTransition();
        }

        UserEntity coach = userRepository.findById(assignment.getCoachId())
            .filter(u -> u.getRole() == Role.COACH && u.getAccountStatus() == AccountStatus.ACTIVE)
            .orElseThrow(AssignmentService::coachNotActive);

        if (assignmentRepository.existsByClientIdAndStatus(clientId, AssignmentStatus.ACTIVE)) {
            throw activeCoachAlreadyExists();
        }

        Instant now = nowSeconds();
        assignment.setStatus(AssignmentStatus.ACTIVE);
        assignment.setActivatedAt(now);

        CoachAssignmentEntity saved;
        try {
            saved = assignmentRepository.saveAndFlush(assignment);
        } catch (DataIntegrityViolationException ex) {
            throw activeCoachAlreadyExists();
        }

        // Intentionally does NOT grant COACH_DATA_SHARING consent automatically (Invariants #6 & #7).
        auditLogService.record(
            clientId,
            clientPrincipal.role(),
            "ASSIGNMENT_ACCEPTED",
            AUDIT_TARGET_TYPE,
            String.valueOf(saved.getId()),
            requestId,
            now
        );

        return toSingleResponse(saved);
    }

    @Transactional
    public AssignmentResponse declineAssignment(
        Long assignmentId,
        DeclineAssignmentRequest req,
        CurrentUserPrincipal clientPrincipal,
        String requestId
    ) {
        Long clientId = clientPrincipal.userId();
        userRepository.findByIdForUpdate(clientId);

        CoachAssignmentEntity assignment = assignmentRepository.findById(assignmentId)
            .orElseThrow(AssignmentService::assignmentNotFound);
        if (!assignment.getClientId().equals(clientId)) {
            throw forbiddenAssignmentAction();
        }
        if (assignment.getStatus() != AssignmentStatus.PROPOSED) {
            throw invalidTransition();
        }

        Instant now = nowSeconds();
        assignment.setStatus(AssignmentStatus.DECLINED);
        assignment.setEndedAt(now);
        assignment.setEndReason(normalizeReason(req == null ? null : req.reason()));
        CoachAssignmentEntity saved = assignmentRepository.saveAndFlush(assignment);

        auditLogService.record(
            clientId,
            clientPrincipal.role(),
            "ASSIGNMENT_DECLINED",
            AUDIT_TARGET_TYPE,
            String.valueOf(saved.getId()),
            requestId,
            now
        );

        return toSingleResponse(saved);
    }

    @Transactional
    public AssignmentResponse endAssignmentByClient(
        Long assignmentId,
        EndAssignmentRequest req,
        CurrentUserPrincipal clientPrincipal,
        String requestId
    ) {
        Long clientId = clientPrincipal.userId();
        userRepository.findByIdForUpdate(clientId);

        CoachAssignmentEntity assignment = assignmentRepository.findById(assignmentId)
            .orElseThrow(AssignmentService::assignmentNotFound);
        if (!assignment.getClientId().equals(clientId)) {
            throw forbiddenAssignmentAction();
        }
        if (assignment.getStatus() != AssignmentStatus.ACTIVE) {
            throw invalidTransition();
        }

        Instant now = nowSeconds();
        assignment.setStatus(AssignmentStatus.ENDED);
        assignment.setEndedAt(now);
        assignment.setEndReason(normalizeReason(req == null ? null : req.reason()));
        CoachAssignmentEntity saved = assignmentRepository.saveAndFlush(assignment);

        int revokedCount = revokeActiveSharingConsents(clientId, saved.getId(), now);
        if (revokedCount > 0) {
            auditLogService.record(
                clientId,
                clientPrincipal.role(),
                "COACH_CONSENT_REVOKED",
                AUDIT_TARGET_TYPE,
                String.valueOf(saved.getId()),
                requestId,
                now
            );
        }
        auditLogService.record(
            clientId,
            clientPrincipal.role(),
            "ASSIGNMENT_ENDED",
            AUDIT_TARGET_TYPE,
            String.valueOf(saved.getId()),
            requestId,
            now
        );

        return toSingleResponse(saved);
    }

    @Transactional
    public AssignmentResponse updateAssignmentConsent(
        Long assignmentId,
        AssignmentConsentUpdateRequest req,
        CurrentUserPrincipal clientPrincipal,
        String requestId
    ) {
        Long clientId = clientPrincipal.userId();
        userRepository.findByIdForUpdate(clientId);

        CoachAssignmentEntity assignment = assignmentRepository.findById(assignmentId)
            .orElseThrow(AssignmentService::assignmentNotFound);
        if (!assignment.getClientId().equals(clientId)) {
            throw forbiddenAssignmentAction();
        }
        if (assignment.getStatus() != AssignmentStatus.ACTIVE) {
            throw new AuthException(
                HttpStatus.CONFLICT,
                "ASSIGNMENT_NOT_ACTIVE",
                "Chỉ có thể bật hoặc thu hồi quyền chia sẻ dữ liệu khi phân công đang ở trạng thái hoạt động."
            );
        }

        Instant now = nowSeconds();
        String policyVersion = req.policyVersion().trim();

        if (Boolean.TRUE.equals(req.granted())) {
            userRepository.findById(assignment.getCoachId())
                .filter(u -> u.getRole() == Role.COACH && u.getAccountStatus() == AccountStatus.ACTIVE)
                .orElseThrow(AssignmentService::coachNotActive);

            Optional<ConsentRecordEntity> latestOpt = consentRecordRepository
                .findFirstByUserIdAndPurposeAndAssignmentIdOrderByRecordedAtDescIdDesc(
                    clientId,
                    ConsentPurpose.COACH_DATA_SHARING,
                    assignment.getId()
                );
            if (latestOpt.isPresent() && latestOpt.get().isGranted() && latestOpt.get().getRevokedAt() == null) {
                return toSingleResponse(assignment);
            }

            ConsentRecordEntity record = new ConsentRecordEntity();
            record.setUserId(clientId);
            record.setPurpose(ConsentPurpose.COACH_DATA_SHARING);
            record.setAssignmentId(assignment.getId());
            record.setPolicyVersion(policyVersion);
            record.setGranted(true);
            record.setRecordedAt(now);
            record.setRevokedAt(null);
            consentRecordRepository.saveAndFlush(record);

            auditLogService.record(
                clientId,
                clientPrincipal.role(),
                "COACH_CONSENT_GRANTED",
                AUDIT_TARGET_TYPE,
                String.valueOf(assignment.getId()),
                requestId,
                now
            );
        } else {
            revokeActiveSharingConsents(clientId, assignment.getId(), now);

            ConsentRecordEntity revocationRecord = new ConsentRecordEntity();
            revocationRecord.setUserId(clientId);
            revocationRecord.setPurpose(ConsentPurpose.COACH_DATA_SHARING);
            revocationRecord.setAssignmentId(assignment.getId());
            revocationRecord.setPolicyVersion(policyVersion);
            revocationRecord.setGranted(false);
            revocationRecord.setRecordedAt(now);
            revocationRecord.setRevokedAt(now);
            consentRecordRepository.saveAndFlush(revocationRecord);

            auditLogService.record(
                clientId,
                clientPrincipal.role(),
                "COACH_CONSENT_REVOKED",
                AUDIT_TARGET_TYPE,
                String.valueOf(assignment.getId()),
                requestId,
                now
            );
        }

        return toSingleResponse(assignment);
    }

    @Transactional(readOnly = true)
    public ConsentHistoryResponse listClientConsents(CurrentUserPrincipal clientPrincipal) {
        List<ConsentRecordItem> items = consentRecordRepository
            .findByUserIdOrderByRecordedAtDescIdDesc(clientPrincipal.userId())
            .stream()
            .map(c -> new ConsentRecordItem(
                c.getId(),
                c.getPurpose(),
                c.getAssignmentId(),
                c.getPolicyVersion(),
                c.isGranted(),
                c.getRecordedAt(),
                c.getRevokedAt()
            ))
            .toList();
        return new ConsentHistoryResponse(items);
    }

    @Transactional(readOnly = true)
    public AuthorizedCoachClientListResponse listAuthorizedCoachClients(CurrentUserPrincipal coachPrincipal) {
        Long coachId = coachPrincipal.userId();
        List<CoachAssignmentEntity> activeAssignments = assignmentRepository
            .findByCoachIdAndStatusOrderByActivatedAtDescIdDesc(coachId, AssignmentStatus.ACTIVE);

        List<AuthorizedCoachClientItem> authorizedItems = new ArrayList<>();
        for (CoachAssignmentEntity assignment : activeAssignments) {
            Optional<CoachAccessGrant> grantOpt = coachAccessPolicy.evaluateAccess(coachId, assignment.getClientId());
            if (grantOpt.isEmpty()) {
                continue;
            }
            CoachAccessGrant grant = grantOpt.get();
            Optional<UserEntity> clientOpt = userRepository.findById(assignment.getClientId());
            if (clientOpt.isEmpty()) {
                continue;
            }
            UserEntity client = clientOpt.get();
            authorizedItems.add(new AuthorizedCoachClientItem(
                grant.assignmentId(),
                grant.clientUserId(),
                client.getDisplayName(),
                client.getEmail(),
                grant.activatedAt(),
                true,
                grant.consentGrantedAt()
            ));
        }
        return new AuthorizedCoachClientListResponse(authorizedItems, authorizedItems.size());
    }

    @Transactional(readOnly = true)
    public CoachClientAccessCheckResponse checkCoachClientAccess(
        Long clientId,
        CurrentUserPrincipal coachPrincipal
    ) {
        CoachAccessGrant grant = coachAccessPolicy.requireAuthorizedAccess(coachPrincipal.userId(), clientId);
        return new CoachClientAccessCheckResponse(
            true,
            grant.assignmentId(),
            grant.clientUserId(),
            grant.clientDisplayName(),
            grant.activatedAt(),
            grant.activatedAt(),
            true,
            grant.consentPolicyVersion()
        );
    }

    private int revokeActiveSharingConsents(Long clientId, Long assignmentId, Instant now) {
        List<ConsentRecordEntity> openConsents = consentRecordRepository
            .findByUserIdAndPurposeAndAssignmentIdAndGrantedTrueAndRevokedAtIsNull(
                clientId,
                ConsentPurpose.COACH_DATA_SHARING,
                assignmentId
            );
        for (ConsentRecordEntity c : openConsents) {
            c.setRevokedAt(now);
        }
        if (!openConsents.isEmpty()) {
            consentRecordRepository.saveAllAndFlush(openConsents);
        }
        return openConsents.size();
    }

    private AssignmentResponse toSingleResponse(CoachAssignmentEntity entity) {
        return toResponses(List.of(entity)).get(0);
    }

    private List<AssignmentResponse> toResponses(List<CoachAssignmentEntity> entities) {
        if (entities.isEmpty()) {
            return List.of();
        }
        Set<Long> userIds = new HashSet<>();
        Set<Long> coachIds = new HashSet<>();
        for (CoachAssignmentEntity a : entities) {
            userIds.add(a.getCoachId());
            userIds.add(a.getClientId());
            coachIds.add(a.getCoachId());
        }
        Map<Long, UserEntity> usersById = new HashMap<>();
        for (UserEntity u : userRepository.findAllById(userIds)) {
            usersById.put(u.getId(), u);
        }
        Map<Long, ProfessionalCategory> coachCategories = new HashMap<>();
        for (CoachProfileEntity cp : coachProfileRepository.findAllById(coachIds)) {
            coachCategories.put(cp.getUserId(), cp.getProfessionalCategory());
        }

        List<AssignmentResponse> out = new ArrayList<>(entities.size());
        for (CoachAssignmentEntity a : entities) {
            UserEntity coach = usersById.get(a.getCoachId());
            UserEntity client = usersById.get(a.getClientId());

            boolean consentGranted = false;
            Instant consentRecordedAt = null;
            String consentPolicyVersion = null;
            if (a.getStatus() == AssignmentStatus.ACTIVE) {
                Optional<ConsentRecordEntity> latestConsent = consentRecordRepository
                    .findFirstByUserIdAndPurposeAndAssignmentIdOrderByRecordedAtDescIdDesc(
                        a.getClientId(),
                        ConsentPurpose.COACH_DATA_SHARING,
                        a.getId()
                    );
                if (latestConsent.isPresent()
                    && latestConsent.get().isGranted()
                    && latestConsent.get().getRevokedAt() == null) {
                    consentGranted = true;
                    consentRecordedAt = latestConsent.get().getRecordedAt();
                    consentPolicyVersion = latestConsent.get().getPolicyVersion();
                }
            }

            out.add(new AssignmentResponse(
                a.getId(),
                a.getCoachId(),
                coach == null ? null : coach.getDisplayName(),
                coach == null ? null : coach.getEmail(),
                coachCategories.get(a.getCoachId()),
                a.getClientId(),
                client == null ? null : client.getDisplayName(),
                client == null ? null : client.getEmail(),
                a.getAssignedByAdminId(),
                a.getStatus(),
                a.getProposedAt(),
                a.getActivatedAt(),
                a.getEndedAt(),
                a.getEndReason(),
                consentGranted,
                consentRecordedAt,
                consentPolicyVersion
            ));
        }
        return out;
    }

    private Instant nowSeconds() {
        return clock.instant().truncatedTo(ChronoUnit.SECONDS);
    }

    private static String normalizeReason(String reason) {
        if (reason == null) {
            return null;
        }
        String trimmed = reason.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

    private static AuthException activeCoachAlreadyExists() {
        return new AuthException(
            HttpStatus.CONFLICT,
            "ACTIVE_COACH_ALREADY_EXISTS",
            "Khách hàng hiện đã có Huấn luyện viên đang đồng hành. Vui lòng kết thúc phân công hiện tại trước khi đề xuất hoặc chấp nhận phân công mới."
        );
    }

    private static AuthException invalidTransition() {
        return new AuthException(
            HttpStatus.CONFLICT,
            "INVALID_ASSIGNMENT_TRANSITION",
            "Trạng thái phân công hiện tại không cho phép thực hiện thao tác này."
        );
    }

    private static AuthException invalidParticipants() {
        return new AuthException(
            HttpStatus.UNPROCESSABLE_ENTITY,
            "INVALID_ASSIGNMENT_PARTICIPANTS",
            "Tài khoản được chọn không đủ điều kiện phân công (yêu cầu Huấn luyện viên và Khách hàng đều đang hoạt động)."
        );
    }

    private static AuthException coachNotActive() {
        return new AuthException(
            HttpStatus.UNPROCESSABLE_ENTITY,
            "COACH_NOT_ACTIVE",
            "Tài khoản Huấn luyện viên hiện không còn ở trạng thái hoạt động."
        );
    }

    private static AuthException userNotFound() {
        return new AuthException(
            HttpStatus.NOT_FOUND,
            "USER_NOT_FOUND",
            "Không tìm thấy tài khoản Huấn luyện viên hoặc Khách hàng."
        );
    }

    private static AuthException assignmentNotFound() {
        return new AuthException(
            HttpStatus.NOT_FOUND,
            "ASSIGNMENT_NOT_FOUND",
            "Không tìm thấy phân công được yêu cầu."
        );
    }

    private static AuthException forbiddenAssignmentAction() {
        return new AuthException(
            HttpStatus.FORBIDDEN,
            "FORBIDDEN",
            "Bạn không có quyền thực hiện thao tác trên phân công này."
        );
    }
}
