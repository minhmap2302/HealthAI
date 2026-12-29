package vn.healthmate.api.admin;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.options;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import jakarta.servlet.http.Cookie;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.ZoneId;
import java.time.ZoneOffset;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicReference;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Primary;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;
import vn.healthmate.api.auth.AccountStatus;
import vn.healthmate.api.auth.AuthProperties;
import vn.healthmate.api.auth.AuthSecurityEventRepository;
import vn.healthmate.api.auth.ConsentRecordRepository;
import vn.healthmate.api.auth.LoginRateLimiter;
import vn.healthmate.api.auth.RefreshTokenRepository;
import vn.healthmate.api.auth.RefreshTokenStore;
import vn.healthmate.api.auth.Role;
import vn.healthmate.api.auth.UserEntity;
import vn.healthmate.api.auth.UserRepository;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class AdminRbacIntegrationTests {

    private static final Instant FIXED_BASE_INSTANT = Instant.parse("2026-12-28T08:00:00Z");

    @TestConfiguration
    static class ControllableClockConfig {
        @Bean
        @Primary
        MutableClock mutableAdminClock() {
            return new MutableClock(FIXED_BASE_INSTANT);
        }
    }

    static class MutableClock extends Clock {
        private final AtomicReference<Instant> current;

        MutableClock(Instant initial) {
            this.current = new AtomicReference<>(initial);
        }

        void reset(Instant instant) { this.current.set(instant); }
        void advance(Duration duration) { this.current.updateAndGet(i -> i.plus(duration)); }

        @Override public ZoneId getZone() { return ZoneOffset.UTC; }
        @Override public Clock withZone(ZoneId zone) { return this; }
        @Override public Instant instant() { return current.get(); }
    }

    @Autowired private MockMvc mockMvc;
    @Autowired private ObjectMapper objectMapper;
    @Autowired private MutableClock testClock;
    @Autowired private AuthProperties authProperties;
    @Autowired private AdminBootstrapRunner adminBootstrapRunner;
    @Autowired private UserRepository userRepository;
    @Autowired private CoachProfileRepository coachProfileRepository;
    @Autowired private CoachInvitationRepository coachInvitationRepository;
    @Autowired private AuditLogRepository auditLogRepository;
    @Autowired private RefreshTokenRepository refreshTokenRepository;
    @Autowired private ConsentRecordRepository consentRecordRepository;
    @Autowired private AuthSecurityEventRepository securityEventRepository;
    @Autowired private LoginRateLimiter loginRateLimiter;

    @BeforeEach
    void resetState() {
        testClock.reset(FIXED_BASE_INSTANT);
        loginRateLimiter.clearAll();
        resetAdminBootstrapConfig();
        auditLogRepository.deleteAll();
        coachInvitationRepository.deleteAll();
        coachProfileRepository.deleteAll();
        securityEventRepository.deleteAll();
        refreshTokenRepository.deleteAll();
        consentRecordRepository.deleteAll();
        userRepository.deleteAll();
    }

    @Test
    void secCr301And02SelfRegistrationAlwaysPersistsClientRoleRegardlessOfPayload() throws Exception {
        // SEC-CR3-01: Attempt role=ADMIN during public self-registration
        String adminAttemptPayload = """
            {
              "email": "try-admin@example.vn",
              "password": "StrongPass123!",
              "displayName": "Fake Admin",
              "role": "ADMIN",
              "accountStatus": "ACTIVE",
              "birthDate": "1995-05-10",
              "ageConfirmed18Plus": true,
              "coreConsentGranted": true,
              "aiVisionConsentGranted": false
            }
            """;
        MvcResult res1 = mockMvc.perform(post("/api/v1/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(adminAttemptPayload))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.user.role").value("CLIENT"))
            .andExpect(jsonPath("$.user.displayName").value("Fake Admin"))
            .andExpect(jsonPath("$.user.clientBusinessState").value("CLIENT_INDEPENDENT"))
            .andExpect(jsonPath("$.user.mustChangePassword").value(false))
            .andReturn();

        UserEntity saved1 = userRepository.findByEmail("try-admin@example.vn").orElseThrow();
        assertThat(saved1.getRole()).isEqualTo(Role.CLIENT);
        assertThat(saved1.getAccountStatus()).isEqualTo(AccountStatus.ACTIVE);

        String jwt1 = objectMapper.readTree(res1.getResponse().getContentAsString()).path("accessToken").asString();
        mockMvc.perform(get("/api/v1/admin/users").header(HttpHeaders.AUTHORIZATION, "Bearer " + jwt1))
            .andExpect(status().isForbidden())
            .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_PROBLEM_JSON))
            .andExpect(jsonPath("$.errorCode").value("FORBIDDEN"));

        // SEC-CR3-02: Attempt role=COACH during public self-registration
        String coachAttemptPayload = """
            {
              "email": "try-coach@example.vn",
              "password": "StrongPass123!",
              "role": "COACH",
              "birthDate": "1994-03-15",
              "ageConfirmed18Plus": true,
              "coreConsentGranted": true,
              "aiVisionConsentGranted": false
            }
            """;
        MvcResult res2 = mockMvc.perform(post("/api/v1/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(coachAttemptPayload))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.user.role").value("CLIENT"))
            .andReturn();

        UserEntity saved2 = userRepository.findByEmail("try-coach@example.vn").orElseThrow();
        assertThat(saved2.getRole()).isEqualTo(Role.CLIENT);

        String jwt2 = objectMapper.readTree(res2.getResponse().getContentAsString()).path("accessToken").asString();
        mockMvc.perform(get("/api/v1/coach/clients").header(HttpHeaders.AUTHORIZATION, "Bearer " + jwt2))
            .andExpect(status().isForbidden())
            .andExpect(jsonPath("$.errorCode").value("FORBIDDEN"));
    }

    @Test
    void secCr310AdminRoleIsolationAndZeroHealthPiiInUserListing() throws Exception {
        String adminJwt = bootstrapAndLoginAdmin("admin@caloviet.vn", "AdminStrongPass123!");
        String clientJwt = registerAndGetToken("client.iso@example.vn", "StrongPass123!", "Client Iso");

        // Provision + activate a Coach
        JsonNode provisioned = provisionCoach(adminJwt, "coach.iso@caloviet.vn", "Coach Iso", "NUTRITION_PROFESSIONAL", "1991-06-15", "Coach bio");
        String inviteToken = provisioned.path("oneTimeActivationToken").asString();
        activateCoach(inviteToken, "CoachPass123!", null, null, true)
            .andExpect(status().isOk());
        String coachJwt = loginAndGetToken("coach.iso@caloviet.vn", "CoachPass123!");

        // CLIENT and COACH blocked from /api/v1/admin/** with 403
        for (String nonAdminJwt : List.of(clientJwt, coachJwt)) {
            mockMvc.perform(get("/api/v1/admin/users").header(HttpHeaders.AUTHORIZATION, "Bearer " + nonAdminJwt))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.errorCode").value("FORBIDDEN"));

            mockMvc.perform(post("/api/v1/admin/coaches")
                    .header(HttpHeaders.AUTHORIZATION, "Bearer " + nonAdminJwt)
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("{\"email\":\"x@caloviet.vn\",\"displayName\":\"X\",\"professionalCategory\":\"FITNESS_COACH\"}"))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.errorCode").value("FORBIDDEN"));

            mockMvc.perform(patch("/api/v1/admin/users/1/status")
                    .header(HttpHeaders.AUTHORIZATION, "Bearer " + nonAdminJwt)
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("{\"status\":\"SUSPENDED\"}"))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.errorCode").value("FORBIDDEN"));
        }

        // ADMIN blocked from Client private health endpoints, Coach workspace, and locked F09
        for (String forbiddenForAdmin : List.of(
            "/api/v1/profile",
            "/api/v1/profile/metrics",
            "/api/v1/diary/entries",
            "/api/v1/dashboard/summary",
            "/api/v1/targets/me",
            "/api/v1/coach/clients",
            "/api/v1/ai/assistant/messages"
        )) {
            mockMvc.perform(get(forbiddenForAdmin).header(HttpHeaders.AUTHORIZATION, "Bearer " + adminJwt))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.errorCode").value("FORBIDDEN"));
        }

        // Admin user listing returns operational metadata ONLY (zero health PII or passwordHash)
        MvcResult listResult = mockMvc.perform(get("/api/v1/admin/users")
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + adminJwt))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.totalElements").value(3))
            .andExpect(jsonPath("$.items.length()").value(3))
            .andReturn();

        String rawJson = listResult.getResponse().getContentAsString();
        assertThat(rawJson)
            .doesNotContain("passwordHash")
            .doesNotContain("birthDate")
            .doesNotContain("consents")
            .doesNotContain("weight")
            .doesNotContain("height")
            .doesNotContain("bmi");

        // Filter by role=COACH and search query
        mockMvc.perform(get("/api/v1/admin/users")
                .param("role", "COACH")
                .param("status", "ACTIVE")
                .param("q", "coach.iso")
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + adminJwt))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.totalElements").value(1))
            .andExpect(jsonPath("$.items[0].email").value("coach.iso@caloviet.vn"))
            .andExpect(jsonPath("$.items[0].professionalCategory").value("NUTRITION_PROFESSIONAL"))
            .andExpect(jsonPath("$.items[0].nonMedicalScopeAcknowledged").value(true));
    }

    @Test
    void secCr311SuspendedUserJwtAndRefreshCookieRejectedImmediately() throws Exception {
        String adminJwt = bootstrapAndLoginAdmin("admin.susp@caloviet.vn", "AdminStrongPass123!");

        MvcResult regRes = mockMvc.perform(post("/api/v1/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "email": "suspend.target@example.vn",
                      "password": "StrongPass123!",
                      "displayName": "Target Client",
                      "birthDate": "1993-02-20",
                      "ageConfirmed18Plus": true,
                      "coreConsentGranted": true,
                      "aiVisionConsentGranted": false
                    }
                    """))
            .andExpect(status().isCreated())
            .andReturn();

        JsonNode regJson = objectMapper.readTree(regRes.getResponse().getContentAsString());
        Long targetId = regJson.path("user").path("id").asLong();
        String validJwt = regJson.path("accessToken").asString();
        String validRefresh = extractCookieValue(regRes.getResponse().getHeader(HttpHeaders.SET_COOKIE), "hm_refresh_token");

        // Before suspension: JWT works
        mockMvc.perform(get("/api/v1/auth/me").header(HttpHeaders.AUTHORIZATION, "Bearer " + validJwt))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.accountStatus").value("ACTIVE"));

        // Admin suspends user
        mockMvc.perform(patch("/api/v1/admin/users/{userId}/status", targetId)
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + adminJwt)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"status\":\"SUSPENDED\",\"reason\":\"Compliance review\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.accountStatus").value("SUSPENDED"));

        // IMMEDIATELY (clock NOT advanced): previously valid JWT MUST be rejected with 401
        mockMvc.perform(get("/api/v1/auth/me").header(HttpHeaders.AUTHORIZATION, "Bearer " + validJwt))
            .andExpect(status().isUnauthorized())
            .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_PROBLEM_JSON))
            .andExpect(jsonPath("$.errorCode").value("UNAUTHORIZED"));

        // IMMEDIATELY: previously valid refresh cookie MUST be rejected with 401 and cookie cleared
        MvcResult refreshAfterSuspend = mockMvc.perform(post("/api/v1/auth/refresh")
                .cookie(new Cookie("hm_refresh_token", validRefresh)))
            .andExpect(status().isUnauthorized())
            .andReturn();
        assertThat(refreshAfterSuspend.getResponse().getHeader(HttpHeaders.SET_COOKIE)).contains("Max-Age=0");

        // Login while suspended MUST be rejected with 403 ACCOUNT_SUSPENDED
        mockMvc.perform(post("/api/v1/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"suspend.target@example.vn\",\"password\":\"StrongPass123!\"}"))
            .andExpect(status().isForbidden())
            .andExpect(jsonPath("$.errorCode").value("ACCOUNT_SUSPENDED"));

        // Admin reactivates user -> old revoked refresh cookie stays rejected, fresh login succeeds
        mockMvc.perform(patch("/api/v1/admin/users/{userId}/status", targetId)
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + adminJwt)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"status\":\"ACTIVE\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.accountStatus").value("ACTIVE"));

        mockMvc.perform(post("/api/v1/auth/refresh")
                .cookie(new Cookie("hm_refresh_token", validRefresh)))
            .andExpect(status().isUnauthorized());

        mockMvc.perform(post("/api/v1/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"suspend.target@example.vn\",\"password\":\"StrongPass123!\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.user.accountStatus").value("ACTIVE"));
    }

    @Test
    void secCr312InviteTokenExpiryReuseInvalidUnder18AndNonMedicalAckEnforced() throws Exception {
        String adminJwt = bootstrapAndLoginAdmin("admin.inv@caloviet.vn", "AdminStrongPass123!");

        // 1. Invalid token -> 410 INVITATION_INVALID_OR_EXPIRED
        activateCoach("non-existent-random-token", "CoachPass123!", "Any", "1990-01-01", true)
            .andExpect(status().isGone())
            .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_PROBLEM_JSON))
            .andExpect(jsonPath("$.errorCode").value("INVITATION_INVALID_OR_EXPIRED"));

        // 2. Provision coach WITHOUT birthDate (must supply 18+ birthDate during activation)
        JsonNode coach1 = provisionCoach(adminJwt, "coach1@caloviet.vn", "Coach One", "PERSONAL_TRAINER", null, "PT bio");
        String token1 = coach1.path("invitationToken").asString();
        Long coach1Id = coach1.path("coachUserId").asLong();
        assertThat(token1).isNotBlank().isEqualTo(coach1.path("oneTimeActivationToken").asString());
        assertThat(coach1.path("activationPath").asString()).isEqualTo("/activate-invite?token=" + token1);

        // Verify token stored ONLY as SHA-256 hex (never raw)
        CoachInvitationEntity storedInv = coachInvitationRepository.findAll().get(0);
        assertThat(storedInv.getTokenHash()).hasSize(64).isNotEqualTo(token1);
        assertThat(storedInv.getTokenHash()).isEqualTo(RefreshTokenStore.sha256Hex(token1));

        // Unactivated INVITED coach cannot login (403 ACCOUNT_NOT_ACTIVATED)
        mockMvc.perform(post("/api/v1/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"coach1@caloviet.vn\",\"password\":\"Anything123!\"}"))
            .andExpect(status().isForbidden())
            .andExpect(jsonPath("$.errorCode").value("ACCOUNT_NOT_ACTIVATED"));

        // Admin cannot directly flip INVITED -> ACTIVE bypassing invite activation
        mockMvc.perform(patch("/api/v1/admin/users/{userId}/status", coach1Id)
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + adminJwt)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"status\":\"ACTIVE\"}"))
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.errorCode").value("INVALID_STATUS_TRANSITION"));

        // Missing nonMedicalScopeAcknowledged=true -> 422 rejected (and does not burn token)
        activateCoach(token1, "CoachPass123!", "Coach One Updated", "1992-08-01", false)
            .andExpect(status().isUnprocessableContent())
            .andExpect(jsonPath("$.errorCode").value("NON_MEDICAL_SCOPE_ACKNOWLEDGEMENT_REQUIRED"));

        // Under-18 birthDate -> 422 AGE_ELIGIBILITY_UNDER_18 (fail-closed)
        activateCoach(token1, "CoachPass123!", "Coach One Updated", "2010-01-01", true)
            .andExpect(status().isUnprocessableContent())
            .andExpect(jsonPath("$.errorCode").value("AGE_ELIGIBILITY_UNDER_18"));

        // Omitting birthDate when Admin also omitted birthDate -> 422 AGE_ELIGIBILITY_UNDER_18 (fail-closed sentinel)
        activateCoach(token1, "CoachPass123!", "Coach One Updated", null, true)
            .andExpect(status().isUnprocessableContent())
            .andExpect(jsonPath("$.errorCode").value("AGE_ELIGIBILITY_UNDER_18"));

        // Valid 18+ activation with nonMedicalScopeAcknowledged=true -> 200 OK
        activateCoach(token1, "CoachPass123!", "Coach One Updated", "1992-08-01", true)
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.role").value("COACH"))
            .andExpect(jsonPath("$.accountStatus").value("ACTIVE"))
            .andExpect(jsonPath("$.displayName").value("Coach One Updated"))
            .andExpect(jsonPath("$.nonMedicalScopeAcknowledged").value(true))
            .andExpect(jsonPath("$.acknowledgedAt").isNotEmpty());

        // Reusing already-used token -> 410 INVITATION_INVALID_OR_EXPIRED
        activateCoach(token1, "AnotherPass123!", "Coach One", "1992-08-01", true)
            .andExpect(status().isGone())
            .andExpect(jsonPath("$.errorCode").value("INVITATION_INVALID_OR_EXPIRED"));

        // 3. Provision second coach and let token expire (> 24h) -> 410 INVITATION_INVALID_OR_EXPIRED
        JsonNode coach2 = provisionCoach(adminJwt, "coach2@caloviet.vn", "Coach Two", "FITNESS_COACH", "1990-05-05", null);
        String token2 = coach2.path("oneTimeActivationToken").asString();
        testClock.advance(Duration.ofHours(24).plusMinutes(1));

        activateCoach(token2, "CoachPass123!", null, null, true)
            .andExpect(status().isGone())
            .andExpect(jsonPath("$.errorCode").value("INVITATION_INVALID_OR_EXPIRED"));
    }

    @Test
    void secCr314ForgedUserIdIgnoredAndAdminSelfSuspendRejected() throws Exception {
        String adminJwt = bootstrapAndLoginAdmin("admin.sec14@caloviet.vn", "AdminStrongPass123!");
        UserEntity admin = userRepository.findByEmail("admin.sec14@caloviet.vn").orElseThrow();

        // Admin self-suspend rejected with 409 SELF_STATUS_CHANGE_FORBIDDEN
        mockMvc.perform(patch("/api/v1/admin/users/{userId}/status", admin.getId())
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + adminJwt)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"status\":\"SUSPENDED\"}"))
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.errorCode").value("SELF_STATUS_CHANGE_FORBIDDEN"));

        assertThat(userRepository.findById(admin.getId()).orElseThrow().getAccountStatus())
            .isEqualTo(AccountStatus.ACTIVE);

        // Forged invitedByAdminId / userId in Coach provision body is ignored; SecurityContext principal is used
        String forgedProvision = """
            {
              "userId": 99999,
              "invitedByAdminId": 88888,
              "email": "forged.check@caloviet.vn",
              "displayName": "Coach Forged Check",
              "birthDate": "1990-01-01",
              "professionalCategory": "FITNESS_COACH"
            }
            """;
        mockMvc.perform(post("/api/v1/admin/coaches")
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + adminJwt)
                .contentType(MediaType.APPLICATION_JSON)
                .content(forgedProvision))
            .andExpect(status().isCreated());

        List<CoachInvitationEntity> invitations = coachInvitationRepository.findAll();
        assertThat(invitations).hasSize(1);
        assertThat(invitations.get(0).getInvitedByAdminId()).isEqualTo(admin.getId());

        // Forged query param / header on /api/v1/auth/me ignored in favor of SecurityContext principal
        mockMvc.perform(get("/api/v1/auth/me")
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + adminJwt)
                .header("X-User-Id", "99999")
                .param("userId", "99999"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.id").value(admin.getId()))
            .andExpect(jsonPath("$.email").value("admin.sec14@caloviet.vn"))
            .andExpect(jsonPath("$.role").value("ADMIN"));
    }

    @Test
    void e2eAdminBootstrapProvisionActivateCoachLoginSuspendAndCors15174() throws Exception {
        // 1. Idempotent Admin bootstrap from configured properties
        authProperties.getAdminBootstrap().setEmail("root.admin@caloviet.vn");
        authProperties.getAdminBootstrap().setPassword("BootstrapAdminPass123!");
        authProperties.getAdminBootstrap().setDisplayName("CaloViet Admin");
        authProperties.getAdminBootstrap().setBirthDate("1989-07-07");

        assertThat(adminBootstrapRunner.bootstrapIfConfigured()).isTrue();
        assertThat(adminBootstrapRunner.bootstrapIfConfigured()).isFalse(); // idempotent!

        // 2. Admin login + /auth/me contract check
        String adminJwt = loginAndGetToken("root.admin@caloviet.vn", "BootstrapAdminPass123!");
        mockMvc.perform(get("/api/v1/auth/me").header(HttpHeaders.AUTHORIZATION, "Bearer " + adminJwt))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.role").value("ADMIN"))
            .andExpect(jsonPath("$.accountStatus").value("ACTIVE"))
            .andExpect(jsonPath("$.mustChangePassword").value(true))
            .andExpect(jsonPath("$.displayName").value("CaloViet Admin"));

        // 3. Provision Coach -> Activate -> Coach login -> Verify /auth/me -> Admin suspend -> Immediate revocation
        JsonNode provisioned = provisionCoach(adminJwt, "e2e.coach@caloviet.vn", "Coach E2E", "FITNESS_COACH", "1991-09-09", "Certified coach");
        Long coachId = provisioned.path("coachUserId").asLong();
        String token = provisioned.path("oneTimeActivationToken").asString();

        activateCoach(token, "CoachE2ePass123!", null, null, true)
            .andExpect(status().isOk());

        MvcResult coachLogin = mockMvc.perform(post("/api/v1/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"e2e.coach@caloviet.vn\",\"password\":\"CoachE2ePass123!\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.user.role").value("COACH"))
            .andExpect(jsonPath("$.user.accountStatus").value("ACTIVE"))
            .andReturn();

        String coachJwt = objectMapper.readTree(coachLogin.getResponse().getContentAsString()).path("accessToken").asString();
        String coachRefresh = extractCookieValue(coachLogin.getResponse().getHeader(HttpHeaders.SET_COOKIE), "hm_refresh_token");

        mockMvc.perform(get("/api/v1/auth/me").header(HttpHeaders.AUTHORIZATION, "Bearer " + coachJwt))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.role").value("COACH"))
            .andExpect(jsonPath("$.displayName").value("Coach E2E"));

        mockMvc.perform(patch("/api/v1/admin/users/{userId}/status", coachId)
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + adminJwt)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"status\":\"SUSPENDED\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.accountStatus").value("SUSPENDED"));

        mockMvc.perform(get("/api/v1/auth/me").header(HttpHeaders.AUTHORIZATION, "Bearer " + coachJwt))
            .andExpect(status().isUnauthorized());

        mockMvc.perform(post("/api/v1/auth/refresh").cookie(new Cookie("hm_refresh_token", coachRefresh)))
            .andExpect(status().isUnauthorized());

        // 4. Verify audit trail recorded zero-PII lifecycle actions
        List<String> actions = auditLogRepository.findAll().stream().map(AuditLogEntity::getAction).toList();
        assertThat(actions).contains("ADMIN_BOOTSTRAPPED", "COACH_PROVISIONED", "COACH_ACTIVATED", "USER_SUSPENDED");

        // 5. Verify CORS preflight allows Frontend Track port 15174 & PATCH method
        mockMvc.perform(options("/api/v1/admin/users/1/status")
                .header(HttpHeaders.ORIGIN, "http://127.0.0.1:15174")
                .header(HttpHeaders.ACCESS_CONTROL_REQUEST_METHOD, "PATCH"))
            .andExpect(status().isOk())
            .andExpect(header().string(HttpHeaders.ACCESS_CONTROL_ALLOW_ORIGIN, "http://127.0.0.1:15174"))
            .andExpect(header().string(HttpHeaders.ACCESS_CONTROL_ALLOW_METHODS, org.hamcrest.Matchers.containsString("PATCH")));
    }

    private void resetAdminBootstrapConfig() {
        authProperties.getAdminBootstrap().setEmail("");
        authProperties.getAdminBootstrap().setPassword("");
        authProperties.getAdminBootstrap().setPasswordHash("");
        authProperties.getAdminBootstrap().setDisplayName("System Administrator");
        authProperties.getAdminBootstrap().setBirthDate("1990-01-01");
    }

    private String bootstrapAndLoginAdmin(String email, String password) throws Exception {
        authProperties.getAdminBootstrap().setEmail(email);
        authProperties.getAdminBootstrap().setPassword(password);
        authProperties.getAdminBootstrap().setDisplayName("Test Admin");
        authProperties.getAdminBootstrap().setBirthDate("1990-01-01");
        adminBootstrapRunner.bootstrapIfConfigured();
        resetAdminBootstrapConfig();
        return loginAndGetToken(email, password);
    }

    private String registerAndGetToken(String email, String password, String displayName) throws Exception {
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("email", email);
        body.put("password", password);
        body.put("displayName", displayName);
        body.put("birthDate", "1995-05-05");
        body.put("ageConfirmed18Plus", true);
        body.put("coreConsentGranted", true);
        body.put("aiVisionConsentGranted", false);
        MvcResult res = mockMvc.perform(post("/api/v1/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(body)))
            .andExpect(status().isCreated())
            .andReturn();
        return objectMapper.readTree(res.getResponse().getContentAsString()).path("accessToken").asString();
    }

    private String loginAndGetToken(String email, String password) throws Exception {
        MvcResult res = mockMvc.perform(post("/api/v1/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of("email", email, "password", password))))
            .andExpect(status().isOk())
            .andReturn();
        return objectMapper.readTree(res.getResponse().getContentAsString()).path("accessToken").asString();
    }

    private JsonNode provisionCoach(
        String adminJwt,
        String email,
        String displayName,
        String category,
        String birthDate,
        String bio
    ) throws Exception {
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("email", email);
        body.put("displayName", displayName);
        body.put("professionalCategory", category);
        if (birthDate != null) {
            body.put("birthDate", birthDate);
        }
        if (bio != null) {
            body.put("bio", bio);
        }
        MvcResult res = mockMvc.perform(post("/api/v1/admin/coaches")
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + adminJwt)
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(body)))
            .andExpect(status().isCreated())
            .andReturn();
        return objectMapper.readTree(res.getResponse().getContentAsString());
    }

    private org.springframework.test.web.servlet.ResultActions activateCoach(
        String token,
        String password,
        String displayName,
        String birthDate,
        boolean nonMedicalAck
    ) throws Exception {
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("token", token);
        body.put("password", password);
        body.put("nonMedicalScopeAcknowledged", nonMedicalAck);
        if (displayName != null) {
            body.put("displayName", displayName);
        }
        if (birthDate != null) {
            body.put("birthDate", birthDate);
        }
        return mockMvc.perform(post("/api/v1/auth/activate-invite")
            .contentType(MediaType.APPLICATION_JSON)
            .content(objectMapper.writeValueAsString(body)));
    }

    private static String extractCookieValue(String setCookieHeader, String name) {
        if (setCookieHeader == null) return "";
        String prefix = name + "=";
        int start = setCookieHeader.indexOf(prefix);
        if (start < 0) return "";
        int end = setCookieHeader.indexOf(';', start);
        return end < 0 ? setCookieHeader.substring(start + prefix.length()) : setCookieHeader.substring(start + prefix.length(), end);
    }
}
