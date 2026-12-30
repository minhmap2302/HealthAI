package vn.healthmate.api.assignment;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import java.time.Instant;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import vn.healthmate.api.auth.AccountStatus;
import vn.healthmate.api.auth.AuthException;
import vn.healthmate.api.auth.ConsentPurpose;
import vn.healthmate.api.auth.ConsentRecordEntity;
import vn.healthmate.api.auth.ConsentRecordRepository;
import vn.healthmate.api.auth.Role;
import vn.healthmate.api.auth.UserEntity;
import vn.healthmate.api.auth.UserRepository;

class CoachAccessPolicyUnitTests {

    private UserRepository userRepository;
    private CoachAssignmentRepository assignmentRepository;
    private ConsentRecordRepository consentRecordRepository;
    private CoachAccessPolicy policy;

    @BeforeEach
    void setUp() {
        userRepository = mock(UserRepository.class);
        assignmentRepository = mock(CoachAssignmentRepository.class);
        consentRecordRepository = mock(ConsentRecordRepository.class);
        policy = new CoachAccessPolicy(userRepository, assignmentRepository, consentRecordRepository);
    }

    @Test
    void grantsAccessOnlyWhenAllFiveConditionsHoldAndPreservesActivatedAtBoundary() {
        Instant activatedAt = Instant.parse("2026-12-30T06:00:00Z");
        Instant consentedAt = Instant.parse("2026-12-30T06:05:00Z");

        UserEntity coach = user(Role.COACH, AccountStatus.ACTIVE, "Coach A");
        UserEntity client = user(Role.CLIENT, AccountStatus.ACTIVE, "Client A");
        CoachAssignmentEntity assignment = activeAssignment(10L, 20L, activatedAt);
        ConsentRecordEntity consent = consent(20L, assignment.getId(), true, consentedAt, null);

        when(userRepository.findById(10L)).thenReturn(Optional.of(coach));
        when(userRepository.findById(20L)).thenReturn(Optional.of(client));
        when(assignmentRepository.findByCoachIdAndClientIdAndStatus(10L, 20L, AssignmentStatus.ACTIVE))
            .thenReturn(Optional.of(assignment));
        when(consentRecordRepository.findFirstByUserIdAndPurposeAndAssignmentIdOrderByRecordedAtDescIdDesc(
            20L, ConsentPurpose.COACH_DATA_SHARING, assignment.getId()
        )).thenReturn(Optional.of(consent));

        CoachAccessGrant grant = policy.requireAuthorizedAccess(10L, 20L);
        assertThat(grant.coachUserId()).isEqualTo(10L);
        assertThat(grant.clientUserId()).isEqualTo(20L);
        assertThat(grant.activatedAt()).isEqualTo(activatedAt);
        assertThat(grant.consentGrantedAt()).isEqualTo(consentedAt);
        assertThat(grant.consentPolicyVersion()).isEqualTo("cr3-v1");
    }

    @Test
    void deniesWhenConsentMissingOrRevokedOrAccountSuspended() {
        Instant activatedAt = Instant.parse("2026-12-30T06:00:00Z");
        UserEntity coach = user(Role.COACH, AccountStatus.ACTIVE, "Coach A");
        UserEntity client = user(Role.CLIENT, AccountStatus.ACTIVE, "Client A");
        CoachAssignmentEntity assignment = activeAssignment(10L, 20L, activatedAt);

        when(userRepository.findById(10L)).thenReturn(Optional.of(coach));
        when(userRepository.findById(20L)).thenReturn(Optional.of(client));
        when(assignmentRepository.findByCoachIdAndClientIdAndStatus(10L, 20L, AssignmentStatus.ACTIVE))
            .thenReturn(Optional.of(assignment));

        // 1. Missing consent
        when(consentRecordRepository.findFirstByUserIdAndPurposeAndAssignmentIdOrderByRecordedAtDescIdDesc(
            20L, ConsentPurpose.COACH_DATA_SHARING, assignment.getId()
        )).thenReturn(Optional.empty());
        assertDenied(10L, 20L);

        // 2. Revoked consent
        ConsentRecordEntity revoked = consent(20L, assignment.getId(), true, activatedAt, activatedAt.plusSeconds(60));
        when(consentRecordRepository.findFirstByUserIdAndPurposeAndAssignmentIdOrderByRecordedAtDescIdDesc(
            20L, ConsentPurpose.COACH_DATA_SHARING, assignment.getId()
        )).thenReturn(Optional.of(revoked));
        assertDenied(10L, 20L);

        // 3. Suspended Client
        client.setAccountStatus(AccountStatus.SUSPENDED);
        ConsentRecordEntity valid = consent(20L, assignment.getId(), true, activatedAt, null);
        when(consentRecordRepository.findFirstByUserIdAndPurposeAndAssignmentIdOrderByRecordedAtDescIdDesc(
            20L, ConsentPurpose.COACH_DATA_SHARING, assignment.getId()
        )).thenReturn(Optional.of(valid));
        assertDenied(10L, 20L);

        // 4. Suspended Coach
        client.setAccountStatus(AccountStatus.ACTIVE);
        coach.setAccountStatus(AccountStatus.SUSPENDED);
        assertDenied(10L, 20L);
    }

    private void assertDenied(Long coachId, Long clientId) {
        assertThatThrownBy(() -> policy.requireAuthorizedAccess(coachId, clientId))
            .isInstanceOf(AuthException.class)
            .satisfies(ex -> {
                AuthException ae = (AuthException) ex;
                assertThat(ae.getStatus()).isEqualTo(HttpStatus.FORBIDDEN);
                assertThat(ae.getErrorCode()).isEqualTo(CoachAccessPolicy.ACCESS_DENIED_ERROR_CODE);
            });
    }

    private static UserEntity user(Role role, AccountStatus status, String name) {
        UserEntity u = new UserEntity();
        u.setRole(role);
        u.setAccountStatus(status);
        u.setDisplayName(name);
        return u;
    }

    private static CoachAssignmentEntity activeAssignment(Long coachId, Long clientId, Instant activatedAt) {
        CoachAssignmentEntity a = new CoachAssignmentEntity();
        a.setCoachId(coachId);
        a.setClientId(clientId);
        a.setStatus(AssignmentStatus.ACTIVE);
        a.setActivatedAt(activatedAt);
        return a;
    }

    private static ConsentRecordEntity consent(
        Long userId,
        Long assignmentId,
        boolean granted,
        Instant recordedAt,
        Instant revokedAt
    ) {
        ConsentRecordEntity c = new ConsentRecordEntity();
        c.setUserId(userId);
        c.setPurpose(ConsentPurpose.COACH_DATA_SHARING);
        c.setAssignmentId(assignmentId);
        c.setPolicyVersion("cr3-v1");
        c.setGranted(granted);
        c.setRecordedAt(recordedAt);
        c.setRevokedAt(revokedAt);
        return c;
    }
}
