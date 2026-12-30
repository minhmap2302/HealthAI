package vn.healthmate.api.assignment;

import java.util.Optional;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import vn.healthmate.api.auth.AccountStatus;
import vn.healthmate.api.auth.AuthException;
import vn.healthmate.api.auth.ConsentPurpose;
import vn.healthmate.api.auth.ConsentRecordEntity;
import vn.healthmate.api.auth.ConsentRecordRepository;
import vn.healthmate.api.auth.Role;
import vn.healthmate.api.auth.UserEntity;
import vn.healthmate.api.auth.UserRepository;

/**
 * Centralized ReBAC + Consent authorization gate for all protected Coach-Client access.
 * Queries the authoritative database state directly with zero permission caching so
 * consent revocation, assignment termination, and account suspension take effect immediately.
 */
@Service
public class CoachAccessPolicy {

    public static final String ACCESS_DENIED_ERROR_CODE = "COACH_ACCESS_DENIED_OR_REVOKED";
    public static final String ACCESS_DENIED_MESSAGE_VI =
        "Bạn không có quyền truy cập học viên này hoặc quyền chia sẻ dữ liệu đã bị thu hồi.";

    private final UserRepository userRepository;
    private final CoachAssignmentRepository assignmentRepository;
    private final ConsentRecordRepository consentRecordRepository;

    public CoachAccessPolicy(
        UserRepository userRepository,
        CoachAssignmentRepository assignmentRepository,
        ConsentRecordRepository consentRecordRepository
    ) {
        this.userRepository = userRepository;
        this.assignmentRepository = assignmentRepository;
        this.consentRecordRepository = consentRecordRepository;
    }

    @Transactional(readOnly = true)
    public CoachAccessGrant requireAuthorizedAccess(Long coachUserId, Long clientUserId) {
        return evaluateAccess(coachUserId, clientUserId)
            .orElseThrow(() -> new AuthException(
                HttpStatus.FORBIDDEN,
                ACCESS_DENIED_ERROR_CODE,
                ACCESS_DENIED_MESSAGE_VI
            ));
    }

    @Transactional(readOnly = true)
    public Optional<CoachAccessGrant> evaluateAccess(Long coachUserId, Long clientUserId) {
        if (coachUserId == null || clientUserId == null || coachUserId.equals(clientUserId)) {
            return Optional.empty();
        }

        Optional<UserEntity> coachOpt = userRepository.findById(coachUserId);
        if (coachOpt.isEmpty()) {
            return Optional.empty();
        }
        UserEntity coach = coachOpt.get();
        if (coach.getRole() != Role.COACH || coach.getAccountStatus() != AccountStatus.ACTIVE) {
            return Optional.empty();
        }

        Optional<UserEntity> clientOpt = userRepository.findById(clientUserId);
        if (clientOpt.isEmpty()) {
            return Optional.empty();
        }
        UserEntity client = clientOpt.get();
        if (client.getRole() != Role.CLIENT || client.getAccountStatus() != AccountStatus.ACTIVE) {
            return Optional.empty();
        }

        Optional<CoachAssignmentEntity> assignmentOpt = assignmentRepository
            .findByCoachIdAndClientIdAndStatus(coachUserId, clientUserId, AssignmentStatus.ACTIVE);
        if (assignmentOpt.isEmpty()) {
            return Optional.empty();
        }
        CoachAssignmentEntity assignment = assignmentOpt.get();
        if (assignment.getActivatedAt() == null) {
            return Optional.empty();
        }

        Optional<ConsentRecordEntity> latestConsentOpt = consentRecordRepository
            .findFirstByUserIdAndPurposeAndAssignmentIdOrderByRecordedAtDescIdDesc(
                clientUserId,
                ConsentPurpose.COACH_DATA_SHARING,
                assignment.getId()
            );
        if (latestConsentOpt.isEmpty()) {
            return Optional.empty();
        }
        ConsentRecordEntity consent = latestConsentOpt.get();
        if (!consent.isGranted() || consent.getRevokedAt() != null) {
            return Optional.empty();
        }

        return Optional.of(new CoachAccessGrant(
            assignment.getId(),
            coachUserId,
            clientUserId,
            client.getDisplayName(),
            assignment.getActivatedAt(),
            consent.getPolicyVersion(),
            consent.getRecordedAt()
        ));
    }
}
