package vn.healthmate.api.assignment;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.time.Instant;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Callable;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;
import vn.healthmate.api.admin.AuditLogEntity;
import vn.healthmate.api.admin.AuditLogRepository;
import vn.healthmate.api.admin.CoachInvitationRepository;
import vn.healthmate.api.admin.CoachProfileEntity;
import vn.healthmate.api.admin.CoachProfileRepository;
import vn.healthmate.api.admin.ProfessionalCategory;
import vn.healthmate.api.auth.AccountStatus;
import vn.healthmate.api.auth.AuthSecurityEventRepository;
import vn.healthmate.api.auth.ConsentRecordRepository;
import vn.healthmate.api.auth.JwtTokenService;
import vn.healthmate.api.auth.LoginRateLimiter;
import vn.healthmate.api.auth.RefreshTokenRepository;
import vn.healthmate.api.auth.Role;
import vn.healthmate.api.auth.UserEntity;
import vn.healthmate.api.auth.UserRepository;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class CoachAssignmentIntegrationTests {

    @Autowired private MockMvc mockMvc;
    @Autowired private ObjectMapper objectMapper;
    @Autowired private UserRepository userRepository;
    @Autowired private CoachProfileRepository coachProfileRepository;
    @Autowired private CoachInvitationRepository coachInvitationRepository;
    @Autowired private CoachAssignmentRepository assignmentRepository;
    @Autowired private ConsentRecordRepository consentRecordRepository;
    @Autowired private AuditLogRepository auditLogRepository;
    @Autowired private RefreshTokenRepository refreshTokenRepository;
    @Autowired private AuthSecurityEventRepository authSecurityEventRepository;
    @Autowired private LoginRateLimiter loginRateLimiter;
    @Autowired private JwtTokenService jwtTokenService;
    @Autowired private PasswordEncoder passwordEncoder;

    private UserEntity admin;
    private UserEntity coachA;
    private UserEntity coachB;
    private UserEntity clientA;
    private UserEntity clientB;

    private String adminToken;
    private String coachAToken;
    private String coachBToken;
    private String clientAToken;
    private String clientBToken;

    @BeforeEach
    void setUp() {
        loginRateLimiter.clearAll();
        consentRecordRepository.deleteAll();
        assignmentRepository.deleteAll();
        auditLogRepository.deleteAll();
        coachInvitationRepository.deleteAll();
        coachProfileRepository.deleteAll();
        refreshTokenRepository.deleteAll();
        authSecurityEventRepository.deleteAll();
        userRepository.deleteAll();

        admin = createUser("admin.uft02@example.test", "Admin UFT02", Role.ADMIN, AccountStatus.ACTIVE);
        coachA = createCoach("coacha.uft02@example.test", "Coach A", ProfessionalCategory.NUTRITION_PROFESSIONAL, AccountStatus.ACTIVE);
        coachB = createCoach("coachb.uft02@example.test", "Coach B", ProfessionalCategory.FITNESS_COACH, AccountStatus.ACTIVE);
        clientA = createUser("clienta.uft02@example.test", "Client A", Role.CLIENT, AccountStatus.ACTIVE);
        clientB = createUser("clientb.uft02@example.test", "Client B", Role.CLIENT, AccountStatus.ACTIVE);

        adminToken = bearer(admin);
        coachAToken = bearer(coachA);
        coachBToken = bearer(coachB);
        clientAToken = bearer(clientA);
        clientBToken = bearer(clientB);
    }

    @Test
    void secUft02_01_02_12_adminOnlyProposalAndParticipantValidationAndNoBlanketHealthAccess() throws Exception {
        // Non-ADMIN forbidden from proposing or listing admin assignments
        mockMvc.perform(post("/api/v1/admin/assignments")
                .header(HttpHeaders.AUTHORIZATION, clientAToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("coachId", coachA.getId(), "clientId", clientA.getId()))))
            .andExpect(status().isForbidden())
            .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_PROBLEM_JSON));

        mockMvc.perform(get("/api/v1/admin/assignments")
                .header(HttpHeaders.AUTHORIZATION, coachAToken))
            .andExpect(status().isForbidden());

        // Admin cannot access client or coach protected endpoints
        mockMvc.perform(get("/api/v1/assignments/me").header(HttpHeaders.AUTHORIZATION, adminToken))
            .andExpect(status().isForbidden());
        mockMvc.perform(get("/api/v1/privacy/consents").header(HttpHeaders.AUTHORIZATION, adminToken))
            .andExpect(status().isForbidden());
        mockMvc.perform(get("/api/v1/coach/clients").header(HttpHeaders.AUTHORIZATION, adminToken))
            .andExpect(status().isForbidden());

        // Invalid participants: wrong roles or non-ACTIVE status
        UserEntity invitedCoach = createCoach("invited.coach@example.test", "Invited", ProfessionalCategory.PERSONAL_TRAINER, AccountStatus.INVITED);
        mockMvc.perform(post("/api/v1/admin/assignments")
                .header(HttpHeaders.AUTHORIZATION, adminToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("coachId", invitedCoach.getId(), "clientId", clientA.getId()))))
            .andExpect(status().isUnprocessableEntity())
            .andExpect(jsonPath("$.errorCode").value("INVALID_ASSIGNMENT_PARTICIPANTS"));

        mockMvc.perform(post("/api/v1/admin/assignments")
                .header(HttpHeaders.AUTHORIZATION, adminToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("coachId", clientB.getId(), "clientId", clientA.getId()))))
            .andExpect(status().isUnprocessableEntity())
            .andExpect(jsonPath("$.errorCode").value("INVALID_ASSIGNMENT_PARTICIPANTS"));
    }

    @Test
    void secUft02_03_od08DeferredDoesNotAutoTerminateActiveAssignment() throws Exception {
        Long idA = propose(coachA.getId(), clientA.getId());
        accept(idA, clientAToken);

        // Attempt proposal for Coach B with replaceActive=false -> 409 ACTIVE_COACH_ALREADY_EXISTS
        mockMvc.perform(post("/api/v1/admin/assignments")
                .header(HttpHeaders.AUTHORIZATION, adminToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("coachId", coachB.getId(), "clientId", clientA.getId(), "replaceActive", false))))
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.errorCode").value("ACTIVE_COACH_ALREADY_EXISTS"));

        // Attempt proposal for Coach B with replaceActive=true -> 409 DIRECT_REASSIGNMENT_DEFERRED
        mockMvc.perform(post("/api/v1/admin/assignments")
                .header(HttpHeaders.AUTHORIZATION, adminToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("coachId", coachB.getId(), "clientId", clientA.getId(), "replaceActive", true))))
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.errorCode").value("DIRECT_REASSIGNMENT_DEFERRED"));

        // Coach A assignment remains ACTIVE intact
        CoachAssignmentEntity stillActive = assignmentRepository.findById(idA).orElseThrow();
        assertThat(stillActive.getStatus()).isEqualTo(AssignmentStatus.ACTIVE);
    }

    @Test
    void secUft02_04_clientOwnershipAndForgedIdentifierProtection() throws Exception {
        Long idA = propose(coachA.getId(), clientA.getId());

        // Client B tries to accept, decline, end, or update consent on Client A's assignment
        mockMvc.perform(post("/api/v1/assignments/{id}/accept", idA)
                .header(HttpHeaders.AUTHORIZATION, clientBToken))
            .andExpect(status().isForbidden())
            .andExpect(jsonPath("$.errorCode").value("FORBIDDEN"));

        mockMvc.perform(post("/api/v1/assignments/{id}/decline", idA)
                .header(HttpHeaders.AUTHORIZATION, clientBToken))
            .andExpect(status().isForbidden());

        mockMvc.perform(put("/api/v1/assignments/{id}/consent", idA)
                .header(HttpHeaders.AUTHORIZATION, clientBToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("granted", true, "policyVersion", "cr3-v1"))))
            .andExpect(status().isForbidden());

        assertThat(assignmentRepository.findById(idA).orElseThrow().getStatus()).isEqualTo(AssignmentStatus.PROPOSED);
    }

    @Test
    void secUft02_05_06_07_08_09_10_16_17_fullLifecycleAcceptWithoutConsentGrantRevokeEndAndAudit() throws Exception {
        Long assignmentId = propose(coachA.getId(), clientA.getId());

        // While PROPOSED: Coach A denied & consent update rejected
        mockMvc.perform(get("/api/v1/coach/clients/{clientId}/access-check", clientA.getId())
                .header(HttpHeaders.AUTHORIZATION, coachAToken))
            .andExpect(status().isForbidden())
            .andExpect(jsonPath("$.errorCode").value("COACH_ACCESS_DENIED_OR_REVOKED"));

        mockMvc.perform(put("/api/v1/assignments/{id}/consent", assignmentId)
                .header(HttpHeaders.AUTHORIZATION, clientAToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("granted", true, "policyVersion", "cr3-v1"))))
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.errorCode").value("ASSIGNMENT_NOT_ACTIVE"));

        // Accept assignment: ACTIVE, activatedAt set, dataSharingConsentGranted MUST be false
        MvcResult acceptRes = mockMvc.perform(post("/api/v1/assignments/{id}/accept", assignmentId)
                .header(HttpHeaders.AUTHORIZATION, clientAToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("ACTIVE"))
            .andExpect(jsonPath("$.activatedAt").isNotEmpty())
            .andExpect(jsonPath("$.dataSharingConsentGranted").value(false))
            .andReturn();
        String activatedAt = objectMapper.readTree(acceptRes.getResponse().getContentAsString()).get("activatedAt").asText();

        // /auth/me reflects CLIENT_ASSIGNED
        mockMvc.perform(get("/api/v1/auth/me").header(HttpHeaders.AUTHORIZATION, clientAToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.clientBusinessState").value("CLIENT_ASSIGNED"));

        // Without explicit consent: Coach A STILL denied & roster empty
        mockMvc.perform(get("/api/v1/coach/clients").header(HttpHeaders.AUTHORIZATION, coachAToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.total").value(0))
            .andExpect(jsonPath("$.items").isEmpty());

        mockMvc.perform(get("/api/v1/coach/clients/{clientId}/access-check", clientA.getId())
                .header(HttpHeaders.AUTHORIZATION, coachAToken))
            .andExpect(status().isForbidden())
            .andExpect(jsonPath("$.errorCode").value("COACH_ACCESS_DENIED_OR_REVOKED"));

        // Unrelated Coach B & non-existent clientId return identical 403 anti-enumeration error
        mockMvc.perform(get("/api/v1/coach/clients/{clientId}/access-check", clientA.getId())
                .header(HttpHeaders.AUTHORIZATION, coachBToken))
            .andExpect(status().isForbidden())
            .andExpect(jsonPath("$.errorCode").value("COACH_ACCESS_DENIED_OR_REVOKED"));

        mockMvc.perform(get("/api/v1/coach/clients/{clientId}/access-check", 999999L)
                .header(HttpHeaders.AUTHORIZATION, coachBToken))
            .andExpect(status().isForbidden())
            .andExpect(jsonPath("$.errorCode").value("COACH_ACCESS_DENIED_OR_REVOKED"));

        // Client A grants explicit COACH_DATA_SHARING consent scoped to assignmentId
        mockMvc.perform(put("/api/v1/assignments/{id}/consent", assignmentId)
                .header(HttpHeaders.AUTHORIZATION, clientAToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("granted", true, "policyVersion", "cr3-v1"))))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.dataSharingConsentGranted").value(true))
            .andExpect(jsonPath("$.consentPolicyVersion").value("cr3-v1"));

        // Coach A now authorized with exact activatedAt historical visibility boundary
        mockMvc.perform(get("/api/v1/coach/clients").header(HttpHeaders.AUTHORIZATION, coachAToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.total").value(1))
            .andExpect(jsonPath("$.items[0].clientId").value(clientA.getId()))
            .andExpect(jsonPath("$.items[0].activatedAt").value(activatedAt))
            .andExpect(jsonPath("$.items[0].dataSharingConsentGranted").value(true));

        mockMvc.perform(get("/api/v1/coach/clients/{clientId}/access-check", clientA.getId())
                .header(HttpHeaders.AUTHORIZATION, coachAToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.authorized").value(true))
            .andExpect(jsonPath("$.activatedAt").value(activatedAt))
            .andExpect(jsonPath("$.historicalVisibilityBoundary").value(activatedAt));

        // Client A revokes consent -> immediate Coach A denial while assignment remains ACTIVE
        mockMvc.perform(put("/api/v1/assignments/{id}/consent", assignmentId)
                .header(HttpHeaders.AUTHORIZATION, clientAToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("granted", false, "policyVersion", "cr3-v1"))))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("ACTIVE"))
            .andExpect(jsonPath("$.dataSharingConsentGranted").value(false));

        mockMvc.perform(get("/api/v1/coach/clients").header(HttpHeaders.AUTHORIZATION, coachAToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.total").value(0));

        mockMvc.perform(get("/api/v1/coach/clients/{clientId}/access-check", clientA.getId())
                .header(HttpHeaders.AUTHORIZATION, coachAToken))
            .andExpect(status().isForbidden())
            .andExpect(jsonPath("$.errorCode").value("COACH_ACCESS_DENIED_OR_REVOKED"));

        // Re-grant consent while still ACTIVE succeeds
        mockMvc.perform(put("/api/v1/assignments/{id}/consent", assignmentId)
                .header(HttpHeaders.AUTHORIZATION, clientAToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("granted", true, "policyVersion", "cr3-v1"))))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.dataSharingConsentGranted").value(true));

        // Client A ends assignment -> ENDED, consent revoked, Coach A denied, Client returns to CLIENT_INDEPENDENT
        mockMvc.perform(post("/api/v1/assignments/{id}/end", assignmentId)
                .header(HttpHeaders.AUTHORIZATION, clientAToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("reason", "Chuyển sang chế độ tự theo dõi"))))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("ENDED"))
            .andExpect(jsonPath("$.dataSharingConsentGranted").value(false));

        mockMvc.perform(get("/api/v1/coach/clients/{clientId}/access-check", clientA.getId())
                .header(HttpHeaders.AUTHORIZATION, coachAToken))
            .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/v1/auth/me").header(HttpHeaders.AUTHORIZATION, clientAToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.clientBusinessState").value("CLIENT_INDEPENDENT"));

        // Client consent history visible via GET /api/v1/privacy/consents
        mockMvc.perform(get("/api/v1/privacy/consents").header(HttpHeaders.AUTHORIZATION, clientAToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.items.length()").value(3));

        // Audit logs contain all lifecycle events and zero email/PII
        List<AuditLogEntity> logs = auditLogRepository.findAll();
        List<String> actions = logs.stream().map(AuditLogEntity::getAction).toList();
        assertThat(actions).contains(
            "ASSIGNMENT_PROPOSED",
            "ASSIGNMENT_ACCEPTED",
            "COACH_CONSENT_GRANTED",
            "COACH_CONSENT_REVOKED",
            "ASSIGNMENT_ENDED"
        );
        for (AuditLogEntity entry : logs) {
            assertThat(entry.getTargetId()).doesNotContain("@");
        }
    }

    @Test
    void secUft02_11_suspendedClientOrCoachImmediatelyDenied() throws Exception {
        Long assignmentId = propose(coachA.getId(), clientA.getId());
        accept(assignmentId, clientAToken);
        grantConsent(assignmentId, clientAToken);

        // Suspend Client A -> Coach A immediately loses access
        mockMvc.perform(patch("/api/v1/admin/users/{id}/status", clientA.getId())
                .header(HttpHeaders.AUTHORIZATION, adminToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("status", "SUSPENDED", "reason", "Audit test"))))
            .andExpect(status().isOk());

        mockMvc.perform(get("/api/v1/coach/clients").header(HttpHeaders.AUTHORIZATION, coachAToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.total").value(0));

        mockMvc.perform(get("/api/v1/coach/clients/{clientId}/access-check", clientA.getId())
                .header(HttpHeaders.AUTHORIZATION, coachAToken))
            .andExpect(status().isForbidden())
            .andExpect(jsonPath("$.errorCode").value("COACH_ACCESS_DENIED_OR_REVOKED"));

        // Reactivate Client A, then suspend Coach A -> Coach A JWT rejected immediately
        mockMvc.perform(patch("/api/v1/admin/users/{id}/status", clientA.getId())
                .header(HttpHeaders.AUTHORIZATION, adminToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("status", "ACTIVE"))))
            .andExpect(status().isOk());

        mockMvc.perform(patch("/api/v1/admin/users/{id}/status", coachA.getId())
                .header(HttpHeaders.AUTHORIZATION, adminToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("status", "SUSPENDED"))))
            .andExpect(status().isOk());

        mockMvc.perform(get("/api/v1/coach/clients").header(HttpHeaders.AUTHORIZATION, coachAToken))
            .andExpect(status().isUnauthorized());
    }

    @Test
    void secUft02_13_14_15_concurrentAcceptOneWinnerMultipleClientsPerCoachAndIndependentDecline() throws Exception {
        // Decline keeps Client B independent
        Long declinedId = propose(coachB.getId(), clientB.getId());
        mockMvc.perform(post("/api/v1/assignments/{id}/decline", declinedId)
                .header(HttpHeaders.AUTHORIZATION, clientBToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("reason", "Muốn tự theo dõi trước"))))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("DECLINED"));

        mockMvc.perform(get("/api/v1/assignments/me").header(HttpHeaders.AUTHORIZATION, clientBToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.clientBusinessState").value("CLIENT_INDEPENDENT"))
            .andExpect(jsonPath("$.activeAssignment").isEmpty())
            .andExpect(jsonPath("$.historicalAssignments.length()").value(1));

        // Concurrent accept for Client A on two PROPOSED assignments (Coach A and Coach B)
        Long id1 = propose(coachA.getId(), clientA.getId());
        Long id2 = propose(coachB.getId(), clientA.getId());

        CountDownLatch ready = new CountDownLatch(2);
        CountDownLatch start = new CountDownLatch(1);
        ExecutorService pool = Executors.newFixedThreadPool(2);
        try {
            Callable<Integer> task1 = () -> {
                ready.countDown();
                start.await();
                return mockMvc.perform(post("/api/v1/assignments/{id}/accept", id1)
                        .header(HttpHeaders.AUTHORIZATION, clientAToken))
                    .andReturn().getResponse().getStatus();
            };
            Callable<Integer> task2 = () -> {
                ready.countDown();
                start.await();
                return mockMvc.perform(post("/api/v1/assignments/{id}/accept", id2)
                        .header(HttpHeaders.AUTHORIZATION, clientAToken))
                    .andReturn().getResponse().getStatus();
            };
            Future<Integer> f1 = pool.submit(task1);
            Future<Integer> f2 = pool.submit(task2);
            ready.await();
            start.countDown();
            List<Integer> statuses = new ArrayList<>(List.of(f1.get(), f2.get()));
            statuses.sort(Integer::compareTo);
            assertThat(statuses).containsExactly(200, 409);
        } finally {
            pool.shutdownNow();
        }

        assertThat(userRepository.countActiveCoachAssignmentsForClient(clientA.getId())).isEqualTo(1L);

        // Multiple Clients per Coach: Coach A serves both Client A (if winner) or assign Coach A to Client B too
        CoachAssignmentEntity winning = assignmentRepository.findByClientIdOrderByProposedAtDescIdDesc(clientA.getId())
            .stream().filter(a -> a.getStatus() == AssignmentStatus.ACTIVE).findFirst().orElseThrow();
        Long winningCoachId = winning.getCoachId();
        String winningCoachToken = winningCoachId.equals(coachA.getId()) ? coachAToken : coachBToken;
        grantConsent(winning.getId(), clientAToken);

        Long secondClientAssignmentId = propose(winningCoachId, clientB.getId());
        accept(secondClientAssignmentId, clientBToken);
        grantConsent(secondClientAssignmentId, clientBToken);

        mockMvc.perform(get("/api/v1/coach/clients").header(HttpHeaders.AUTHORIZATION, winningCoachToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.total").value(2));
    }

    @Test
    void secUft02_18_nonNegotiableGatesPreserved() throws Exception {
        mockMvc.perform(get("/api/v1/health"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.aiMode").value("MOCK_ONLY"))
            .andExpect(jsonPath("$.f09Status").value("LOCKED"))
            .andExpect(jsonPath("$.v1Scope").value("ADULT_18_PLUS_ONLY"));

        mockMvc.perform(post("/api/v1/ai/assistant/chat")
                .header(HttpHeaders.AUTHORIZATION, clientAToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{}"))
            .andExpect(status().isForbidden());
    }

    private Long propose(Long coachId, Long clientId) throws Exception {
        MvcResult res = mockMvc.perform(post("/api/v1/admin/assignments")
                .header(HttpHeaders.AUTHORIZATION, adminToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("coachId", coachId, "clientId", clientId))))
            .andExpect(status().isCreated())
            .andReturn();
        JsonNode node = objectMapper.readTree(res.getResponse().getContentAsString());
        return node.get("id").asLong();
    }

    private void accept(Long assignmentId, String clientToken) throws Exception {
        mockMvc.perform(post("/api/v1/assignments/{id}/accept", assignmentId)
                .header(HttpHeaders.AUTHORIZATION, clientToken))
            .andExpect(status().isOk());
    }

    private void grantConsent(Long assignmentId, String clientToken) throws Exception {
        mockMvc.perform(put("/api/v1/assignments/{id}/consent", assignmentId)
                .header(HttpHeaders.AUTHORIZATION, clientToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("granted", true, "policyVersion", "cr3-v1"))))
            .andExpect(status().isOk());
    }

    private UserEntity createUser(String email, String displayName, Role role, AccountStatus status) {
        UserEntity u = new UserEntity();
        u.setEmail(email);
        u.setDisplayName(displayName);
        u.setPasswordHash(passwordEncoder.encode("StrongPass123!"));
        u.setBirthDate(LocalDate.of(1995, 5, 10));
        u.setAgeConfirmed18Plus(true);
        u.setRole(role);
        u.setAccountStatus(status);
        u.setCreatedAt(Instant.now());
        u.setUpdatedAt(Instant.now());
        return userRepository.saveAndFlush(u);
    }

    private UserEntity createCoach(String email, String displayName, ProfessionalCategory category, AccountStatus status) {
        UserEntity u = createUser(email, displayName, Role.COACH, status);
        CoachProfileEntity profile = new CoachProfileEntity();
        profile.setUserId(u.getId());
        profile.setProfessionalCategory(category);
        profile.setNonMedicalScopeAcknowledged(status == AccountStatus.ACTIVE);
        profile.setAcknowledgedAt(status == AccountStatus.ACTIVE ? Instant.now() : null);
        profile.setUpdatedAt(Instant.now());
        coachProfileRepository.saveAndFlush(profile);
        return u;
    }

    private String bearer(UserEntity user) {
        return "Bearer " + jwtTokenService.issueAccessToken(user.getId(), user.getEmail(), user.getRole());
    }

    private String json(Object obj) {
        return objectMapper.writeValueAsString(obj);
    }
}
