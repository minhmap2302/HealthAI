package vn.healthmate.api.application;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import jakarta.servlet.http.Cookie;
import java.time.Instant;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Callable;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import org.junit.jupiter.api.AfterEach;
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
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.support.TransactionTemplate;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;
import vn.healthmate.api.admin.AuditLogEntity;
import vn.healthmate.api.admin.AuditLogRepository;
import vn.healthmate.api.admin.CoachInvitationRepository;
import vn.healthmate.api.admin.CoachProfileEntity;
import vn.healthmate.api.admin.CoachProfileRepository;
import vn.healthmate.api.admin.ProfessionalCategory;
import vn.healthmate.api.assignment.AssignmentSource;
import vn.healthmate.api.assignment.AssignmentStatus;
import vn.healthmate.api.assignment.CoachAssignmentEntity;
import vn.healthmate.api.assignment.CoachAssignmentRepository;
import vn.healthmate.api.auth.AccountStatus;
import vn.healthmate.api.auth.AuthSecurityEventRepository;
import vn.healthmate.api.auth.ConsentRecordRepository;
import vn.healthmate.api.auth.JwtTokenService;
import vn.healthmate.api.auth.LoginRateLimiter;
import vn.healthmate.api.auth.RefreshTokenRepository;
import vn.healthmate.api.auth.Role;
import vn.healthmate.api.auth.UserEntity;
import vn.healthmate.api.auth.UserRepository;
import vn.healthmate.api.notification.NotificationEntity;
import vn.healthmate.api.notification.NotificationEventType;
import vn.healthmate.api.notification.NotificationRepository;
import vn.healthmate.api.notification.NotificationService;
import vn.healthmate.api.referral.CoachReferralInvitationRepository;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class CoachApplicationAndNotificationIntegrationTests {

    @Autowired private MockMvc mockMvc;
    @Autowired private ObjectMapper objectMapper;
    @Autowired private UserRepository userRepository;
    @Autowired private CoachProfileRepository coachProfileRepository;
    @Autowired private CoachInvitationRepository coachInvitationRepository;
    @Autowired private CoachAssignmentRepository assignmentRepository;
    @Autowired private CoachApplicationRepository applicationRepository;
    @Autowired private CoachReferralInvitationRepository referralRepository;
    @Autowired private NotificationRepository notificationRepository;
    @Autowired private NotificationService notificationService;
    @Autowired private ConsentRecordRepository consentRecordRepository;
    @Autowired private AuditLogRepository auditLogRepository;
    @Autowired private RefreshTokenRepository refreshTokenRepository;
    @Autowired private AuthSecurityEventRepository authSecurityEventRepository;
    @Autowired private LoginRateLimiter loginRateLimiter;
    @Autowired private JwtTokenService jwtTokenService;
    @Autowired private PasswordEncoder passwordEncoder;
    @Autowired private PlatformTransactionManager txManager;

    private UserEntity admin;
    private UserEntity existingCoach;
    private String adminToken;

    @BeforeEach
    void setUp() {
        loginRateLimiter.clearAll();
        notificationRepository.deleteAll();
        consentRecordRepository.deleteAll();
        assignmentRepository.deleteAll();
        referralRepository.deleteAll();
        applicationRepository.deleteAll();
        auditLogRepository.deleteAll();
        coachInvitationRepository.deleteAll();
        coachProfileRepository.deleteAll();
        refreshTokenRepository.deleteAll();
        authSecurityEventRepository.deleteAll();
        userRepository.deleteAll();

        admin = createUser("admin.cr4@example.test", "Admin CR4", Role.ADMIN, AccountStatus.ACTIVE);
        existingCoach = createCoach("coach.cr4@example.test", "Existing Coach", AccountStatus.ACTIVE);
        adminToken = bearer(admin);
    }

    @AfterEach
    void tearDown() {
        notificationRepository.deleteAll();
        consentRecordRepository.deleteAll();
        assignmentRepository.deleteAll();
        referralRepository.deleteAll();
        applicationRepository.deleteAll();
        auditLogRepository.deleteAll();
        coachInvitationRepository.deleteAll();
        coachProfileRepository.deleteAll();
        refreshTokenRepository.deleteAll();
        authSecurityEventRepository.deleteAll();
        userRepository.deleteAll();
    }

    @Test
    void secCr4_01_02_03_13_19_20_22_25_publicApplicationClientOnlyApproveStaleJwtRevokedAndDataPreserved() throws Exception {
        // Under-18 applicant rejected fail-closed (SEC-CR4-20)
        Map<String, Object> under18 = publicAppPayload("minor.app@example.test", "Minor App", LocalDate.now().minusYears(16).toString());
        mockMvc.perform(post("/api/v1/coach-applications")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(under18)))
            .andExpect(status().isUnprocessableContent())
            .andExpect(jsonPath("$.errorCode").value("AGE_ELIGIBILITY_UNDER_18"));
        assertThat(userRepository.existsByEmail("minor.app@example.test")).isFalse();

        // Public application with forged role=COACH still persists role=CLIENT (SEC-CR4-01)
        Map<String, Object> payload = new LinkedHashMap<>(publicAppPayload("applicant1@example.test", "Applicant One", "1993-04-10"));
        payload.put("role", "COACH");
        payload.put("status", "APPROVED");

        MvcResult createdRes = mockMvc.perform(post("/api/v1/coach-applications")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(payload)))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.status").value("PENDING_REVIEW"))
            .andReturn();
        Long appId = objectMapper.readTree(createdRes.getResponse().getContentAsString()).get("id").asLong();
        Long applicantId = objectMapper.readTree(createdRes.getResponse().getContentAsString()).get("userId").asLong();

        UserEntity persistedApplicant = userRepository.findById(applicantId).orElseThrow();
        assertThat(persistedApplicant.getRole()).isEqualTo(Role.CLIENT);

        // Admin received same-transaction notification (DEC-04, ADJ-CR4-03)
        MvcResult adminNotifRes = mockMvc.perform(get("/api/v1/notifications")
                .header(HttpHeaders.AUTHORIZATION, adminToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.unreadCount").value(1))
            .andExpect(jsonPath("$.items[0].eventType").value("COACH_APPLICATION_SUBMITTED"))
            .andReturn();
        Long adminNotifId = objectMapper.readTree(adminNotifRes.getResponse().getContentAsString())
            .get("items").get(0).get("id").asLong();

        // Applicant logs in as CLIENT -> sees own status, denied /coach/** & /admin/** (SEC-CR4-02, SEC-CR4-03)
        MvcResult loginRes = mockMvc.perform(post("/api/v1/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("email", "applicant1@example.test", "password", "StrongCoachPass123!"))))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.user.role").value("CLIENT"))
            .andReturn();
        String staleClientJwt = "Bearer " + objectMapper.readTree(loginRes.getResponse().getContentAsString()).get("accessToken").asText();
        Cookie staleRefreshCookie = loginRes.getResponse().getCookie("hm_refresh_token");
        assertThat(staleRefreshCookie).isNotNull();

        mockMvc.perform(get("/api/v1/coach-applications/me").header(HttpHeaders.AUTHORIZATION, staleClientJwt))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.hasApplication").value(true))
            .andExpect(jsonPath("$.canSubmitNewApplication").value(false))
            .andExpect(jsonPath("$.latestApplication.status").value("PENDING_REVIEW"));

        mockMvc.perform(get("/api/v1/coach/clients").header(HttpHeaders.AUTHORIZATION, staleClientJwt))
            .andExpect(status().isForbidden());
        mockMvc.perform(get("/api/v1/admin/coach-applications").header(HttpHeaders.AUTHORIZATION, staleClientJwt))
            .andExpect(status().isForbidden());

        // Cross-account notification access denied (SEC-CR4-13)
        mockMvc.perform(patch("/api/v1/notifications/{id}/read", adminNotifId)
                .header(HttpHeaders.AUTHORIZATION, staleClientJwt))
            .andExpect(status().isForbidden());

        // Admin approves application -> role promoted to COACH, refresh tokens revoked, notification persisted atomically
        long consentsBefore = consentRecordRepository.findByUserIdOrderByRecordedAtAsc(applicantId).size();
        mockMvc.perform(post("/api/v1/admin/coach-applications/{id}/approve", appId)
                .header(HttpHeaders.AUTHORIZATION, adminToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("reviewNote", "Hồ sơ hợp lệ"))))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("APPROVED"));

        // Stale CLIENT JWT rejected immediately with 401 (SEC-CR4-22, ADJ-CR4-02)
        mockMvc.perform(get("/api/v1/auth/me").header(HttpHeaders.AUTHORIZATION, staleClientJwt))
            .andExpect(status().isUnauthorized());
        mockMvc.perform(get("/api/v1/coach/clients").header(HttpHeaders.AUTHORIZATION, staleClientJwt))
            .andExpect(status().isUnauthorized());

        // Stale CLIENT refresh cookie revoked -> 401
        mockMvc.perform(post("/api/v1/auth/refresh").cookie(staleRefreshCookie))
            .andExpect(status().isUnauthorized());

        // Authoritative reauthentication obtains fresh COACH session
        MvcResult relogin = mockMvc.perform(post("/api/v1/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("email", "applicant1@example.test", "password", "StrongCoachPass123!"))))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.user.role").value("COACH"))
            .andReturn();
        String freshCoachJwt = "Bearer " + objectMapper.readTree(relogin.getResponse().getContentAsString()).get("accessToken").asText();

        mockMvc.perform(get("/api/v1/coach/clients").header(HttpHeaders.AUTHORIZATION, freshCoachJwt))
            .andExpect(status().isOk());

        // Applicant received COACH_APPLICATION_APPROVED notification
        mockMvc.perform(get("/api/v1/notifications").header(HttpHeaders.AUTHORIZATION, freshCoachJwt))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.unreadCount").value(1))
            .andExpect(jsonPath("$.items[0].eventType").value("COACH_APPLICATION_APPROVED"));

        // Personal data & audit history preserved (SEC-CR4-25, ADJ-CR4-04, SEC-CR4-19)
        assertThat(consentRecordRepository.findByUserIdOrderByRecordedAtAsc(applicantId).size()).isEqualTo(consentsBefore);
        List<AuditLogEntity> logs = auditLogRepository.findAll();
        assertThat(logs.stream().map(AuditLogEntity::getAction).toList())
            .contains("COACH_APPLICATION_SUBMITTED", "COACH_APPLICATION_APPROVED");
        for (AuditLogEntity l : logs) {
            assertThat(l.getTargetId()).doesNotContain("@");
        }
    }

    @Test
    void secCr4_04_05_06_23_concurrentReviewSuspendedAndActiveOrPendingAssignmentBlocksPromotion() throws Exception {
        // 1. Concurrent approve vs reject -> exactly one 200 and one 409 (SEC-CR4-04)
        UserEntity c1 = createUser("c1.cr4@example.test", "C1", Role.CLIENT, AccountStatus.ACTIVE);
        Long app1 = submitUpgrade(c1);

        // Duplicate pending rejected (SEC-CR4-05)
        mockMvc.perform(post("/api/v1/coach-applications/upgrade")
                .header(HttpHeaders.AUTHORIZATION, bearer(c1))
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(upgradePayload())))
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.errorCode").value("COACH_APPLICATION_ALREADY_PENDING"));

        CountDownLatch ready = new CountDownLatch(2);
        CountDownLatch start = new CountDownLatch(1);
        ExecutorService pool = Executors.newFixedThreadPool(2);
        try {
            Callable<Integer> approveTask = () -> {
                ready.countDown();
                start.await();
                return mockMvc.perform(post("/api/v1/admin/coach-applications/{id}/approve", app1)
                        .header(HttpHeaders.AUTHORIZATION, adminToken))
                    .andReturn().getResponse().getStatus();
            };
            Callable<Integer> rejectTask = () -> {
                ready.countDown();
                start.await();
                return mockMvc.perform(post("/api/v1/admin/coach-applications/{id}/reject", app1)
                        .header(HttpHeaders.AUTHORIZATION, adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json(Map.of("rejectionReason", "Cần bổ sung thêm thông tin kinh nghiệm"))))
                    .andReturn().getResponse().getStatus();
            };
            Future<Integer> f1 = pool.submit(approveTask);
            Future<Integer> f2 = pool.submit(rejectTask);
            ready.await();
            start.countDown();
            List<Integer> statuses = new ArrayList<>(List.of(f1.get(), f2.get()));
            statuses.sort(Integer::compareTo);
            assertThat(statuses).containsExactly(200, 409);
        } finally {
            pool.shutdownNow();
        }

        // 2. Suspended applicant blocked from approval (SEC-CR4-06)
        UserEntity c2 = createUser("c2.cr4@example.test", "C2", Role.CLIENT, AccountStatus.ACTIVE);
        Long app2 = submitUpgrade(c2);
        c2.setAccountStatus(AccountStatus.SUSPENDED);
        userRepository.saveAndFlush(c2);

        mockMvc.perform(post("/api/v1/admin/coach-applications/{id}/approve", app2)
                .header(HttpHeaders.AUTHORIZATION, adminToken))
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.errorCode").value("APPLICANT_NOT_ACTIVE"));

        // 3. PROPOSED & ACTIVE assignments block promotion (SEC-CR4-23, CR004-OD-02, ADJ-CR4-02)
        UserEntity c3 = createUser("c3.cr4@example.test", "C3", Role.CLIENT, AccountStatus.ACTIVE);
        Long app3 = submitUpgrade(c3);
        CoachAssignmentEntity proposed = createAssignment(existingCoach.getId(), c3.getId(), AssignmentStatus.PROPOSED);

        mockMvc.perform(post("/api/v1/admin/coach-applications/{id}/approve", app3)
                .header(HttpHeaders.AUTHORIZATION, adminToken))
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.errorCode").value("CLIENT_HAS_PENDING_COACH_ASSIGNMENT"));

        proposed.setStatus(AssignmentStatus.ACTIVE);
        proposed.setActivatedAt(Instant.now().truncatedTo(ChronoUnit.SECONDS));
        assignmentRepository.saveAndFlush(proposed);

        mockMvc.perform(post("/api/v1/admin/coach-applications/{id}/approve", app3)
                .header(HttpHeaders.AUTHORIZATION, adminToken))
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.errorCode").value("CLIENT_HAS_ACTIVE_COACH_ASSIGNMENT"));
    }

    @Test
    void secCr4_14_24_rejectionCooldown24hAndSameTransactionNotificationRollbackAndDedup() throws Exception {
        UserEntity c = createUser("cooldown.cr4@example.test", "Cooldown Client", Role.CLIENT, AccountStatus.ACTIVE);
        String cToken = bearer(c);
        Long appId = submitUpgrade(c);

        // Reject application
        mockMvc.perform(post("/api/v1/admin/coach-applications/{id}/reject", appId)
                .header(HttpHeaders.AUTHORIZATION, adminToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("rejectionReason", "Thông tin chứng chỉ chưa đầy đủ"))))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("REJECTED"));

        // Immediate resubmission blocked by 24h cooldown (SEC-CR4-24)
        mockMvc.perform(post("/api/v1/coach-applications/upgrade")
                .header(HttpHeaders.AUTHORIZATION, cToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(upgradePayload())))
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.errorCode").value("REAPPLICATION_COOLDOWN_ACTIVE"));

        // Move reviewedAt back 24h + 10s -> resubmission allowed
        CoachApplicationEntity rejected = applicationRepository.findById(appId).orElseThrow();
        rejected.setReviewedAt(Instant.now().minus(24, ChronoUnit.HOURS).minusSeconds(10).truncatedTo(ChronoUnit.SECONDS));
        applicationRepository.saveAndFlush(rejected);

        mockMvc.perform(post("/api/v1/coach-applications/upgrade")
                .header(HttpHeaders.AUTHORIZATION, cToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(upgradePayload())))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.status").value("PENDING_REVIEW"));

        // Same-transaction rollback leaves ZERO orphan notifications & dedup prevents duplicates (SEC-CR4-14)
        long beforeCount = notificationRepository.count();
        TransactionTemplate tt = new TransactionTemplate(txManager);
        try {
            tt.executeWithoutResult(status -> {
                notificationService.createInCurrentTransaction(
                    c.getId(),
                    NotificationEventType.COACH_APPLICATION_APPROVED,
                    "COACH_APPLICATION",
                    "99999",
                    "ROLLBACK_TEST_KEY",
                    "Test rollback",
                    "Must not persist",
                    Instant.now()
                );
                throw new RuntimeException("Simulated rollback");
            });
        } catch (RuntimeException expected) {
            // expected
        }
        assertThat(notificationRepository.count()).isEqualTo(beforeCount);

        tt.executeWithoutResult(status -> {
            notificationService.createInCurrentTransaction(
                c.getId(), NotificationEventType.COACH_APPLICATION_APPROVED, "COACH_APPLICATION", "888",
                "DEDUP_KEY_1", "Title", "Body", Instant.now()
            );
            notificationService.createInCurrentTransaction(
                c.getId(), NotificationEventType.COACH_APPLICATION_APPROVED, "COACH_APPLICATION", "888",
                "DEDUP_KEY_1", "Title", "Body", Instant.now()
            );
        });
        assertThat(notificationRepository.count()).isEqualTo(beforeCount + 1);
    }

    private Long submitUpgrade(UserEntity client) throws Exception {
        MvcResult res = mockMvc.perform(post("/api/v1/coach-applications/upgrade")
                .header(HttpHeaders.AUTHORIZATION, bearer(client))
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(upgradePayload())))
            .andExpect(status().isCreated())
            .andReturn();
        return objectMapper.readTree(res.getResponse().getContentAsString()).get("id").asLong();
    }

    private Map<String, Object> publicAppPayload(String email, String name, String birthDate) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("email", email);
        m.put("password", "StrongCoachPass123!");
        m.put("displayName", name);
        m.put("birthDate", birthDate);
        m.put("ageConfirmed18Plus", true);
        m.put("coreConsentGranted", true);
        m.put("professionalCategory", "NUTRITION_PROFESSIONAL");
        m.put("bio", "Huấn luyện dinh dưỡng thể hình phi lâm sàng.");
        m.put("qualificationsSummary", "3 năm kinh nghiệm huấn luyện dinh dưỡng thể hình cho người trưởng thành.");
        m.put("nonMedicalScopeAcknowledged", true);
        return m;
    }

    private Map<String, Object> upgradePayload() {
        return Map.of(
            "professionalCategory", "FITNESS_COACH",
            "bio", "PT thể hình",
            "qualificationsSummary", "Kinh nghiệm 2 năm hướng dẫn tập luyện và dinh dưỡng cơ bản.",
            "nonMedicalScopeAcknowledged", true
        );
    }

    private CoachAssignmentEntity createAssignment(Long coachId, Long clientId, AssignmentStatus status) {
        CoachAssignmentEntity a = new CoachAssignmentEntity();
        a.setCoachId(coachId);
        a.setClientId(clientId);
        a.setAssignedByAdminId(admin.getId());
        a.setAssignmentSource(AssignmentSource.ADMIN_PROPOSAL);
        a.setStatus(status);
        a.setProposedAt(Instant.now().truncatedTo(ChronoUnit.SECONDS));
        return assignmentRepository.saveAndFlush(a);
    }

    private UserEntity createUser(String email, String name, Role role, AccountStatus status) {
        UserEntity u = new UserEntity();
        u.setEmail(email);
        u.setDisplayName(name);
        u.setPasswordHash(passwordEncoder.encode("StrongPass123!"));
        u.setBirthDate(LocalDate.of(1994, 5, 15));
        u.setAgeConfirmed18Plus(true);
        u.setRole(role);
        u.setAccountStatus(status);
        u.setCreatedAt(Instant.now().truncatedTo(ChronoUnit.SECONDS));
        u.setUpdatedAt(Instant.now().truncatedTo(ChronoUnit.SECONDS));
        return userRepository.saveAndFlush(u);
    }

    private UserEntity createCoach(String email, String name, AccountStatus status) {
        UserEntity u = createUser(email, name, Role.COACH, status);
        CoachProfileEntity p = new CoachProfileEntity();
        p.setUserId(u.getId());
        p.setProfessionalCategory(ProfessionalCategory.NUTRITION_PROFESSIONAL);
        p.setNonMedicalScopeAcknowledged(true);
        p.setAcknowledgedAt(Instant.now().truncatedTo(ChronoUnit.SECONDS));
        p.setUpdatedAt(Instant.now().truncatedTo(ChronoUnit.SECONDS));
        coachProfileRepository.saveAndFlush(p);
        return u;
    }

    private String bearer(UserEntity user) {
        return "Bearer " + jwtTokenService.issueAccessToken(user.getId(), user.getEmail(), user.getRole());
    }

    private String json(Object obj) {
        return objectMapper.writeValueAsString(obj);
    }
}
