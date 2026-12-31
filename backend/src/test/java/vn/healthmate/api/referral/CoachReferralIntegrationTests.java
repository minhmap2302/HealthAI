package vn.healthmate.api.referral;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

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
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;
import vn.healthmate.api.admin.AuditLogRepository;
import vn.healthmate.api.admin.CoachInvitationRepository;
import vn.healthmate.api.admin.CoachProfileEntity;
import vn.healthmate.api.admin.CoachProfileRepository;
import vn.healthmate.api.admin.ProfessionalCategory;
import vn.healthmate.api.application.CoachApplicationRepository;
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
import vn.healthmate.api.notification.NotificationRepository;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class CoachReferralIntegrationTests {

    @Autowired private MockMvc mockMvc;
    @Autowired private ObjectMapper objectMapper;
    @Autowired private UserRepository userRepository;
    @Autowired private CoachProfileRepository coachProfileRepository;
    @Autowired private CoachInvitationRepository coachInvitationRepository;
    @Autowired private CoachAssignmentRepository assignmentRepository;
    @Autowired private CoachApplicationRepository applicationRepository;
    @Autowired private CoachReferralInvitationRepository referralRepository;
    @Autowired private NotificationRepository notificationRepository;
    @Autowired private ConsentRecordRepository consentRecordRepository;
    @Autowired private AuditLogRepository auditLogRepository;
    @Autowired private RefreshTokenRepository refreshTokenRepository;
    @Autowired private AuthSecurityEventRepository authSecurityEventRepository;
    @Autowired private LoginRateLimiter loginRateLimiter;
    @Autowired private JwtTokenService jwtTokenService;
    @Autowired private PasswordEncoder passwordEncoder;

    private UserEntity coachA;
    private UserEntity coachB;
    private UserEntity clientA;
    private UserEntity clientB;
    private String coachAToken;
    private String coachBToken;
    private String clientAToken;
    private String clientBToken;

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

        coachA = createCoach("coacha.ref@example.test", "Coach Alpha", AccountStatus.ACTIVE);
        coachB = createCoach("coachb.ref@example.test", "Coach Beta", AccountStatus.ACTIVE);
        clientA = createUser("clienta.ref@example.test", "Client Alpha", Role.CLIENT, AccountStatus.ACTIVE);
        clientB = createUser("clientb.ref@example.test", "Client Beta", Role.CLIENT, AccountStatus.ACTIVE);

        coachAToken = bearer(coachA);
        coachBToken = bearer(coachB);
        clientAToken = bearer(clientA);
        clientBToken = bearer(clientB);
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
    void secCr4_07_08_09_11_12_generationHashOnlyRevokeAndAntiEnumeration() throws Exception {
        // Non-COACH cannot create referral (SEC-CR4-07)
        mockMvc.perform(post("/api/v1/coach/referrals").header(HttpHeaders.AUTHORIZATION, clientAToken))
            .andExpect(status().isForbidden());

        // Coach A generates referral -> 256-bit token returned once, DB stores only SHA-256 hash (SEC-CR4-11)
        MvcResult created = mockMvc.perform(post("/api/v1/coach/referrals")
                .header(HttpHeaders.AUTHORIZATION, coachAToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("expiresInHours", 48, "note", "Học viên mới"))))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.status").value("ACTIVE"))
            .andExpect(jsonPath("$.referralToken").isNotEmpty())
            .andReturn();
        JsonNode node = objectMapper.readTree(created.getResponse().getContentAsString());
        Long refId = node.get("id").asLong();
        String rawToken = node.get("referralToken").asText();
        assertThat(rawToken.length()).isGreaterThanOrEqualTo(43); // >= 256-bit base64url

        CoachReferralInvitationEntity saved = referralRepository.findById(refId).orElseThrow();
        assertThat(saved.getTokenHash()).isEqualTo(CoachReferralService.sha256Hex(rawToken));
        assertThat(saved.getTokenHash()).isNotEqualTo(rawToken);

        // History never exposes raw token
        MvcResult listRes = mockMvc.perform(get("/api/v1/coach/referrals").header(HttpHeaders.AUTHORIZATION, coachAToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.activeCount").value(1))
            .andReturn();
        assertThat(listRes.getResponse().getContentAsString()).doesNotContain(rawToken);

        // Public validation returns minimal preview
        mockMvc.perform(get("/api/v1/referrals/validate").param("token", rawToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.valid").value(true))
            .andExpect(jsonPath("$.coachDisplayName").value("Coach Alpha"));

        // Coach B cannot revoke Coach A's referral (SEC-CR4-12)
        mockMvc.perform(post("/api/v1/coach/referrals/{id}/revoke", refId)
                .header(HttpHeaders.AUTHORIZATION, coachBToken))
            .andExpect(status().isForbidden());

        // Coach A revokes -> validate & redeem immediately return uniform 410 (SEC-CR4-08, SEC-CR4-09)
        mockMvc.perform(post("/api/v1/coach/referrals/{id}/revoke", refId)
                .header(HttpHeaders.AUTHORIZATION, coachAToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("REVOKED"));

        mockMvc.perform(get("/api/v1/referrals/validate").param("token", rawToken))
            .andExpect(status().isGone())
            .andExpect(jsonPath("$.errorCode").value("REFERRAL_INVALID_OR_EXPIRED"));

        mockMvc.perform(get("/api/v1/referrals/validate").param("token", "nonexistent_random_token_1234567890"))
            .andExpect(status().isGone())
            .andExpect(jsonPath("$.errorCode").value("REFERRAL_INVALID_OR_EXPIRED"));
    }

    @Test
    void secCr4_15_16_17_18_26_atomicRegisterRollbackConsentIndependenceAndNoActiveCoachReplacement() throws Exception {
        // 1. Atomic registration rollback when referralToken is invalid (SEC-CR4-26, ADJ-CR4-05)
        Map<String, Object> badReg = registerPayload("rollback.user@example.test", "invalid_token_that_must_rollback_12345");
        mockMvc.perform(post("/api/v1/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(badReg)))
            .andExpect(status().isGone())
            .andExpect(jsonPath("$.errorCode").value("REFERRAL_INVALID_OR_EXPIRED"));
        assertThat(userRepository.existsByEmail("rollback.user@example.test")).isFalse();

        // 2. Valid referral registration creates CLIENT + PROPOSED assignment with consent=false (SEC-CR4-15, DEC-08)
        String tokenA = issueReferral(coachAToken);
        MvcResult regRes = mockMvc.perform(post("/api/v1/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(registerPayload("new.referred@example.test", tokenA))))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.user.role").value("CLIENT"))
            .andExpect(jsonPath("$.user.clientBusinessState").value("CLIENT_INDEPENDENT"))
            .andExpect(jsonPath("$.proposedAssignmentId").isNumber())
            .andReturn();
        JsonNode regNode = objectMapper.readTree(regRes.getResponse().getContentAsString());
        Long proposedId = regNode.get("proposedAssignmentId").asLong();
        Long newClientId = regNode.get("user").get("id").asLong();
        String newClientJwt = "Bearer " + regNode.get("accessToken").asText();

        CoachAssignmentEntity createdAssignment = assignmentRepository.findById(proposedId).orElseThrow();
        assertThat(createdAssignment.getStatus()).isEqualTo(AssignmentStatus.PROPOSED);
        assertThat(createdAssignment.getAssignmentSource()).isEqualTo(AssignmentSource.COACH_REFERRAL);

        // Coach A still denied before accept + explicit consent
        mockMvc.perform(get("/api/v1/coach/clients/{clientId}/access-check", newClientId)
                .header(HttpHeaders.AUTHORIZATION, coachAToken))
            .andExpect(status().isForbidden());

        // Client accepts -> ACTIVE but consent still false -> Coach A still denied
        mockMvc.perform(post("/api/v1/assignments/{id}/accept", proposedId)
                .header(HttpHeaders.AUTHORIZATION, newClientJwt))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.dataSharingConsentGranted").value(false));

        mockMvc.perform(get("/api/v1/coach/clients/{clientId}/access-check", newClientId)
                .header(HttpHeaders.AUTHORIZATION, coachAToken))
            .andExpect(status().isForbidden());

        // Existing active Coach blocks redeeming Coach B's referral without consuming tokenB (SEC-CR4-16)
        String tokenB = issueReferral(coachBToken);
        mockMvc.perform(post("/api/v1/referrals/redeem")
                .header(HttpHeaders.AUTHORIZATION, newClientJwt)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("referralToken", tokenB))))
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.errorCode").value("ACTIVE_COACH_ALREADY_EXISTS"));

        // tokenB is still valid (unconsumed)
        mockMvc.perform(get("/api/v1/referrals/validate").param("token", tokenB))
            .andExpect(status().isOk());

        // Client grants consent -> Coach A authorized -> revokes -> immediate 403 (SEC-CR4-18)
        mockMvc.perform(put("/api/v1/assignments/{id}/consent", proposedId)
                .header(HttpHeaders.AUTHORIZATION, newClientJwt)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("granted", true, "policyVersion", "cr3-v1"))))
            .andExpect(status().isOk());

        mockMvc.perform(get("/api/v1/coach/clients/{clientId}/access-check", newClientId)
                .header(HttpHeaders.AUTHORIZATION, coachAToken))
            .andExpect(status().isOk());

        mockMvc.perform(put("/api/v1/assignments/{id}/consent", proposedId)
                .header(HttpHeaders.AUTHORIZATION, newClientJwt)
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("granted", false, "policyVersion", "cr3-v1"))))
            .andExpect(status().isOk());

        mockMvc.perform(get("/api/v1/coach/clients/{clientId}/access-check", newClientId)
                .header(HttpHeaders.AUTHORIZATION, coachAToken))
            .andExpect(status().isForbidden());
    }

    @Test
    void secCr4_10_concurrentSingleUseRedemptionOneWinnerAndOneGone() throws Exception {
        String sharedToken = issueReferral(coachA == null ? coachBToken : coachAToken);

        CountDownLatch ready = new CountDownLatch(2);
        CountDownLatch start = new CountDownLatch(1);
        ExecutorService pool = Executors.newFixedThreadPool(2);
        try {
            Callable<Integer> r1 = () -> {
                ready.countDown();
                start.await();
                return mockMvc.perform(post("/api/v1/referrals/redeem")
                        .header(HttpHeaders.AUTHORIZATION, clientAToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json(Map.of("referralToken", sharedToken))))
                    .andReturn().getResponse().getStatus();
            };
            Callable<Integer> r2 = () -> {
                ready.countDown();
                start.await();
                return mockMvc.perform(post("/api/v1/referrals/redeem")
                        .header(HttpHeaders.AUTHORIZATION, clientBToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json(Map.of("referralToken", sharedToken))))
                    .andReturn().getResponse().getStatus();
            };
            Future<Integer> f1 = pool.submit(r1);
            Future<Integer> f2 = pool.submit(r2);
            ready.await();
            start.countDown();
            List<Integer> statuses = new ArrayList<>(List.of(f1.get(), f2.get()));
            statuses.sort(Integer::compareTo);
            assertThat(statuses).containsExactly(201, 410);
        } finally {
            pool.shutdownNow();
        }
    }

    private String issueReferral(String coachToken) throws Exception {
        MvcResult res = mockMvc.perform(post("/api/v1/coach/referrals")
                .header(HttpHeaders.AUTHORIZATION, coachToken))
            .andExpect(status().isCreated())
            .andReturn();
        return objectMapper.readTree(res.getResponse().getContentAsString()).get("referralToken").asText();
    }

    private Map<String, Object> registerPayload(String email, String referralToken) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("email", email);
        m.put("password", "StrongClientPass123!");
        m.put("displayName", "Referred Client");
        m.put("birthDate", "1996-07-20");
        m.put("ageConfirmed18Plus", true);
        m.put("coreConsentGranted", true);
        m.put("aiVisionConsentGranted", false);
        m.put("referralToken", referralToken);
        return m;
    }

    private UserEntity createUser(String email, String name, Role role, AccountStatus status) {
        UserEntity u = new UserEntity();
        u.setEmail(email);
        u.setDisplayName(name);
        u.setPasswordHash(passwordEncoder.encode("StrongPass123!"));
        u.setBirthDate(LocalDate.of(1995, 5, 10));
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
        p.setProfessionalCategory(ProfessionalCategory.PERSONAL_TRAINER);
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
