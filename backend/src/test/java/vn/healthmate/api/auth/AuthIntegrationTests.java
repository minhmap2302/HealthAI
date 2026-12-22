package vn.healthmate.api.auth;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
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
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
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

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class AuthIntegrationTests {

    private static final Instant FIXED_BASE_INSTANT = Instant.parse("2026-12-17T08:00:00Z");

    @TestConfiguration
    static class ControllableClockConfig {
        @Bean
        @Primary
        MutableTestClock mutableTestClock() {
            return new MutableTestClock(FIXED_BASE_INSTANT);
        }
    }

    static class MutableTestClock extends Clock {
        private final AtomicReference<Instant> current;

        MutableTestClock(Instant initial) {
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
    @Autowired private MutableTestClock testClock;
    @Autowired private UserRepository userRepository;
    @Autowired private RefreshTokenRepository refreshTokenRepository;
    @Autowired private ConsentRecordRepository consentRecordRepository;
    @Autowired private AuthSecurityEventRepository securityEventRepository;
    @Autowired private LoginRateLimiter loginRateLimiter;

    @BeforeEach
    void resetState() {
        testClock.reset(FIXED_BASE_INSTANT);
        loginRateLimiter.clearAll();
        securityEventRepository.deleteAll();
        refreshTokenRepository.deleteAll();
        consentRecordRepository.deleteAll();
        userRepository.deleteAll();
    }

    @Test
    void auth01And06ValidAdultRegistrationHashesPasswordAndHidesSensitiveFields() throws Exception {
        MvcResult res = registerRaw("  Adult.User@Example.VN  ", "StrongPass123!", "1998-05-10", true, true, null);
        assertThat(res.getResponse().getStatus()).isEqualTo(201);

        String json = res.getResponse().getContentAsString();
        assertThat(json).doesNotContain("passwordHash").doesNotContain("StrongPass123!");
        JsonNode root = objectMapper.readTree(json);
        assertThat(root.path("accessToken").asString()).isNotBlank();
        assertThat(root.path("user").path("email").asString()).isEqualTo("adult.user@example.vn");
        assertThat(root.path("user").path("ageConfirmed18Plus").asBoolean()).isTrue();

        String setCookie = res.getResponse().getHeader(HttpHeaders.SET_COOKIE);
        assertThat(setCookie).contains("hm_refresh_token=").contains("HttpOnly").contains("SameSite=Lax");
        String rawRefresh = extractCookieValue(setCookie, "hm_refresh_token");
        assertThat(rawRefresh).isNotBlank();

        UserEntity saved = userRepository.findByEmail("adult.user@example.vn").orElseThrow();
        assertThat(saved.getPasswordHash()).startsWith("$2").isNotEqualTo("StrongPass123!");

        List<RefreshTokenEntity> tokens = refreshTokenRepository.findAll();
        assertThat(tokens).hasSize(1);
        assertThat(tokens.get(0).getTokenHash()).hasSize(64).isNotEqualTo(rawRefresh);
        assertThat(tokens.get(0).getTokenHash()).isEqualTo(RefreshTokenStore.sha256Hex(rawRefresh));

        List<ConsentRecordEntity> consents = consentRecordRepository.findByUserIdOrderByRecordedAtAsc(saved.getId());
        assertThat(consents).hasSize(2);
        assertThat(consents).anyMatch(c -> c.getPurpose() == ConsentPurpose.CORE_SERVICE && c.isGranted() && "v1.0".equals(c.getPolicyVersion()));
        assertThat(consents).anyMatch(c -> c.getPurpose() == ConsentPurpose.AI_VISION && !c.isGranted());
    }

    @Test
    void auth02InvalidInputAndDuplicateEmailRejectedWithRfc7807() throws Exception {
        mockMvc.perform(post("/api/v1/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"not-an-email\",\"password\":\"123\",\"birthDate\":\"1995-01-01\",\"ageConfirmed18Plus\":true,\"coreConsentGranted\":true}"))
            .andExpect(status().isBadRequest())
            .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_PROBLEM_JSON))
            .andExpect(jsonPath("$.errorCode").value("VALIDATION_ERROR"))
            .andExpect(jsonPath("$.requestId").isNotEmpty())
            .andExpect(jsonPath("$.fieldErrors.email").isNotEmpty())
            .andExpect(jsonPath("$.fieldErrors.password").isNotEmpty());

        assertThat(registerRaw("dup@example.vn", "StrongPass123!", "1995-01-01", true, true, false).getResponse().getStatus()).isEqualTo(201);

        mockMvc.perform(post("/api/v1/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"DUP@EXAMPLE.VN\",\"password\":\"StrongPass123!\",\"birthDate\":\"1995-01-01\",\"ageConfirmed18Plus\":true,\"coreConsentGranted\":true}"))
            .andExpect(status().isConflict())
            .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_PROBLEM_JSON))
            .andExpect(jsonPath("$.errorCode").value("ACCOUNT_ALREADY_EXISTS"));
    }

    @Test
    void auth03Under18RejectedAndExact18thBirthdayAccepted() throws Exception {
        // Clock = 2026-12-17 -> 2008-12-18 is 17y 364d (MUST REJECT)
        MvcResult under18 = registerRaw("minor@example.vn", "StrongPass123!", "2008-12-18", true, true, false);
        assertThat(under18.getResponse().getStatus()).isEqualTo(422);
        assertThat(objectMapper.readTree(under18.getResponse().getContentAsString()).path("errorCode").asString())
            .isEqualTo("AGE_ELIGIBILITY_UNDER_18");

        // Clock = 2026-12-17 -> 2008-12-17 is exactly 18 years old (MUST ACCEPT)
        MvcResult exact18 = registerRaw("exact18@example.vn", "StrongPass123!", "2008-12-17", true, true, false);
        assertThat(exact18.getResponse().getStatus()).isEqualTo(201);
    }

    @Test
    void auth04MissingMandatoryConsentRejectedAndOptionalConsentIndependent() throws Exception {
        MvcResult missingCore = registerRaw("nocore@example.vn", "StrongPass123!", "1995-01-01", true, false, true);
        assertThat(missingCore.getResponse().getStatus()).isEqualTo(422);
        assertThat(objectMapper.readTree(missingCore.getResponse().getContentAsString()).path("errorCode").asString())
            .isEqualTo("MANDATORY_CONSENT_REQUIRED");

        MvcResult withAi = registerRaw("withai@example.vn", "StrongPass123!", "1995-01-01", true, true, true);
        assertThat(withAi.getResponse().getStatus()).isEqualTo(201);
        UserEntity user = userRepository.findByEmail("withai@example.vn").orElseThrow();
        List<ConsentRecordEntity> consents = consentRecordRepository.findByUserIdOrderByRecordedAtAsc(user.getId());
        assertThat(consents).anyMatch(c -> c.getPurpose() == ConsentPurpose.AI_VISION && c.isGranted());
    }

    @Test
    void auth05LoginValidInvalidAndRateLimited() throws Exception {
        registerRaw("login@example.vn", "StrongPass123!", "1995-01-01", true, true, false);

        mockMvc.perform(post("/api/v1/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"login@example.vn\",\"password\":\"StrongPass123!\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.accessToken").isNotEmpty())
            .andExpect(header().exists(HttpHeaders.SET_COOKIE));

        for (int i = 0; i < 5; i++) {
            mockMvc.perform(post("/api/v1/auth/login")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content("{\"email\":\"login@example.vn\",\"password\":\"WrongPassword!\"}"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.errorCode").value("INVALID_CREDENTIALS"));
        }

        mockMvc.perform(post("/api/v1/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"login@example.vn\",\"password\":\"StrongPass123!\"}"))
            .andExpect(status().isTooManyRequests())
            .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_PROBLEM_JSON))
            .andExpect(jsonPath("$.errorCode").value("AUTH_RATE_LIMITED"));
    }

    @Test
    void auth07And08And15JwtValidationExpiryTamperingAndCrossAccountIsolation() throws Exception {
        MvcResult regA = registerRaw("usera@example.vn", "StrongPass123!", "1995-01-01", true, true, false);
        MvcResult regB = registerRaw("userb@example.vn", "StrongPass123!", "1995-01-01", true, true, false);
        String tokenA = objectMapper.readTree(regA.getResponse().getContentAsString()).path("accessToken").asString();
        String tokenB = objectMapper.readTree(regB.getResponse().getContentAsString()).path("accessToken").asString();
        String rawRefreshA = extractCookieValue(regA.getResponse().getHeader(HttpHeaders.SET_COOKIE), "hm_refresh_token");

        mockMvc.perform(get("/api/v1/auth/me").header(HttpHeaders.AUTHORIZATION, "Bearer " + tokenA))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.email").value("usera@example.vn"));

        mockMvc.perform(get("/api/v1/auth/me").header(HttpHeaders.AUTHORIZATION, "Bearer " + tokenB))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.email").value("userb@example.vn"));

        // Refresh token cannot be used as Bearer access token
        mockMvc.perform(get("/api/v1/auth/me").header(HttpHeaders.AUTHORIZATION, "Bearer " + rawRefreshA))
            .andExpect(status().isUnauthorized());

        // Tampered JWT rejected
        String tampered = tokenA.substring(0, tokenA.length() - 4) + "AAAA";
        mockMvc.perform(get("/api/v1/auth/me").header(HttpHeaders.AUTHORIZATION, "Bearer " + tampered))
            .andExpect(status().isUnauthorized());

        // Malformed JWT rejected
        mockMvc.perform(get("/api/v1/auth/me").header(HttpHeaders.AUTHORIZATION, "Bearer not.a.jwt"))
            .andExpect(status().isUnauthorized());

        // Expired JWT rejected (advance 16 minutes > 15m TTL)
        testClock.advance(Duration.ofMinutes(16));
        mockMvc.perform(get("/api/v1/auth/me").header(HttpHeaders.AUTHORIZATION, "Bearer " + tokenA))
            .andExpect(status().isUnauthorized());
    }

    @Test
    void auth09And10And12And13RefreshRotationReplayRevocationCommittedAndExpiry() throws Exception {
        MvcResult reg = registerRaw("rotate@example.vn", "StrongPass123!", "1995-01-01", true, true, false);
        String t1 = extractCookieValue(reg.getResponse().getHeader(HttpHeaders.SET_COOKIE), "hm_refresh_token");

        // Valid rotation T1 -> T2
        MvcResult ref1 = mockMvc.perform(post("/api/v1/auth/refresh").cookie(new Cookie("hm_refresh_token", t1)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.accessToken").isNotEmpty())
            .andReturn();
        String t2 = extractCookieValue(ref1.getResponse().getHeader(HttpHeaders.SET_COOKIE), "hm_refresh_token");
        assertThat(t2).isNotBlank().isNotEqualTo(t1);

        // Replay T1 -> MUST return 401 REFRESH_TOKEN_REUSE_OR_CONFLICT and revoke ENTIRE family (including T2) permanently!
        mockMvc.perform(post("/api/v1/auth/refresh").cookie(new Cookie("hm_refresh_token", t1)))
            .andExpect(status().isUnauthorized())
            .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_PROBLEM_JSON))
            .andExpect(jsonPath("$.errorCode").value("REFRESH_TOKEN_REUSE_OR_CONFLICT"));

        List<RefreshTokenEntity> familyTokens = refreshTokenRepository.findAll();
        assertThat(familyTokens).hasSize(2);
        assertThat(familyTokens).allSatisfy(rt -> assertThat(rt.getRevokedAt()).isNotNull());
        String familyId = familyTokens.get(0).getTokenFamilyId();
        assertThat(securityEventRepository.findByEventTypeAndTokenFamilyId("REFRESH_TOKEN_REUSE_DETECTED", familyId))
            .isNotEmpty();

        // T2 must now also be rejected because family revocation remained committed
        mockMvc.perform(post("/api/v1/auth/refresh").cookie(new Cookie("hm_refresh_token", t2)))
            .andExpect(status().isUnauthorized());

        // Expired refresh token test (advance 15 days > 14d TTL)
        MvcResult reg2 = registerRaw("expire@example.vn", "StrongPass123!", "1995-01-01", true, true, false);
        String expToken = extractCookieValue(reg2.getResponse().getHeader(HttpHeaders.SET_COOKIE), "hm_refresh_token");
        testClock.advance(Duration.ofDays(15));
        mockMvc.perform(post("/api/v1/auth/refresh").cookie(new Cookie("hm_refresh_token", expToken)))
            .andExpect(status().isUnauthorized())
            .andExpect(jsonPath("$.errorCode").value("INVALID_REFRESH_TOKEN"));
    }

    @Test
    void auth11ConcurrentRefreshCannotCreateTwoValidSuccessors() throws Exception {
        MvcResult reg = registerRaw("race@example.vn", "StrongPass123!", "1995-01-01", true, true, false);
        String t1 = extractCookieValue(reg.getResponse().getHeader(HttpHeaders.SET_COOKIE), "hm_refresh_token");

        ExecutorService pool = Executors.newFixedThreadPool(2);
        CountDownLatch ready = new CountDownLatch(2);
        CountDownLatch go = new CountDownLatch(1);
        List<Future<Integer>> futures = new ArrayList<>();
        for (int i = 0; i < 2; i++) {
            futures.add(pool.submit(() -> {
                ready.countDown();
                go.await();
                MvcResult r = mockMvc.perform(post("/api/v1/auth/refresh").cookie(new Cookie("hm_refresh_token", t1))).andReturn();
                return r.getResponse().getStatus();
            }));
        }
        ready.await();
        go.countDown();
        List<Integer> statuses = List.of(futures.get(0).get(), futures.get(1).get());
        pool.shutdown();

        long okCount = statuses.stream().filter(s -> s == 200).count();
        long unauthCount = statuses.stream().filter(s -> s == 401).count();
        assertThat(okCount).isLessThanOrEqualTo(1);
        assertThat(unauthCount).isGreaterThanOrEqualTo(1);
    }

    @Test
    void auth14LogoutRevokesTokenFamilyAndClearsCookie() throws Exception {
        MvcResult reg = registerRaw("logout@example.vn", "StrongPass123!", "1995-01-01", true, true, false);
        String t1 = extractCookieValue(reg.getResponse().getHeader(HttpHeaders.SET_COOKIE), "hm_refresh_token");

        MvcResult out = mockMvc.perform(post("/api/v1/auth/logout").cookie(new Cookie("hm_refresh_token", t1)))
            .andExpect(status().isNoContent())
            .andReturn();
        assertThat(out.getResponse().getHeader(HttpHeaders.SET_COOKIE)).contains("Max-Age=0");

        mockMvc.perform(post("/api/v1/auth/refresh").cookie(new Cookie("hm_refresh_token", t1)))
            .andExpect(status().isUnauthorized());
    }

    @Test
    void authR01CrossOriginCsrfRejectedOnRefreshAndLogout() throws Exception {
        MvcResult reg = registerRaw("csrf@example.vn", "StrongPass123!", "1995-01-01", true, true, false);
        String t1 = extractCookieValue(reg.getResponse().getHeader(HttpHeaders.SET_COOKIE), "hm_refresh_token");

        // Layer 1: Disallowed Origin header rejected by Spring CorsFilter (403 Forbidden)
        mockMvc.perform(post("/api/v1/auth/refresh")
                .header(HttpHeaders.ORIGIN, "https://evil.example.com")
                .cookie(new Cookie("hm_refresh_token", t1)))
            .andExpect(status().isForbidden());

        // Layer 2: Disallowed Referer header (without Origin) rejected by AuthController with RFC 7807 (403)
        mockMvc.perform(post("/api/v1/auth/logout")
                .header(HttpHeaders.REFERER, "https://evil.example.com/attack")
                .cookie(new Cookie("hm_refresh_token", t1)))
            .andExpect(status().isForbidden())
            .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_PROBLEM_JSON))
            .andExpect(jsonPath("$.errorCode").value("CSRF_ORIGIN_MISMATCH"));
    }

    @Test
    void authR04PasswordExceeding72Utf8BytesRejectedWithoutSilentTruncation() throws Exception {
        // 25 Vietnamese multibyte chars = 75+ UTF-8 bytes (< 128 chars, > 72 bytes)
        String longUnicodePw = "ệ".repeat(25);
        MvcResult res = registerRaw("utf8pw@example.vn", longUnicodePw, "1995-01-01", true, true, false);
        assertThat(res.getResponse().getStatus()).isEqualTo(400);
        assertThat(objectMapper.readTree(res.getResponse().getContentAsString()).path("errorCode").asString())
            .isEqualTo("VALIDATION_ERROR");
    }

    @Test
    void authR06AuthenticatedUserCannotAccessLockedF09Endpoint() throws Exception {
        MvcResult reg = registerRaw("f09lock@example.vn", "StrongPass123!", "1995-01-01", true, true, false);
        String jwt = objectMapper.readTree(reg.getResponse().getContentAsString()).path("accessToken").asString();

        mockMvc.perform(get("/api/v1/ai/assistant/messages")
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + jwt))
            .andExpect(status().isForbidden())
            .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_PROBLEM_JSON))
            .andExpect(jsonPath("$.errorCode").value("FORBIDDEN"));
    }

    @Test
    void authR2BrowserOriginAllowedAndAnonymousRefreshReturns401Not403() throws Exception {
        String validOrigin = "http://127.0.0.1:5173";
        String validReferer = "http://127.0.0.1:5173/login";

        // Anonymous initial refresh with valid browser Origin/Referer must return 401 (not 403 CORS)
        mockMvc.perform(post("/api/v1/auth/refresh")
                .header(HttpHeaders.ORIGIN, validOrigin)
                .header(HttpHeaders.REFERER, validReferer))
            .andExpect(status().isUnauthorized())
            .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_PROBLEM_JSON))
            .andExpect(jsonPath("$.errorCode").value("INVALID_REFRESH_TOKEN"));

        // Register, refresh and logout with valid browser Origin/Referer succeed
        MvcResult reg = mockMvc.perform(post("/api/v1/auth/register")
                .header(HttpHeaders.ORIGIN, validOrigin)
                .header(HttpHeaders.REFERER, validReferer)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"browser@example.vn\",\"password\":\"StrongPass123!\",\"birthDate\":\"1995-05-05\",\"ageConfirmed18Plus\":true,\"coreConsentGranted\":true,\"aiVisionConsentGranted\":false}"))
            .andExpect(status().isCreated())
            .andReturn();
        String t1 = extractCookieValue(reg.getResponse().getHeader(HttpHeaders.SET_COOKIE), "hm_refresh_token");

        MvcResult ref = mockMvc.perform(post("/api/v1/auth/refresh")
                .header(HttpHeaders.ORIGIN, validOrigin)
                .header(HttpHeaders.REFERER, validReferer)
                .cookie(new Cookie("hm_refresh_token", t1)))
            .andExpect(status().isOk())
            .andReturn();
        String t2 = extractCookieValue(ref.getResponse().getHeader(HttpHeaders.SET_COOKIE), "hm_refresh_token");

        mockMvc.perform(post("/api/v1/auth/logout")
                .header(HttpHeaders.ORIGIN, validOrigin)
                .header(HttpHeaders.REFERER, validReferer)
                .cookie(new Cookie("hm_refresh_token", t2)))
            .andExpect(status().isNoContent());
    }

    @Test
    void cr2Ac06And07And08AuthMeReturnsAdditiveEligibilityIgnoresClientClaimsAndKeepsF09Locked() throws Exception {
        MvcResult reg = registerRaw("cr2adult@example.vn", "StrongPass123!", "1996-04-12", true, true, true);
        assertThat(reg.getResponse().getStatus()).isEqualTo(201);
        JsonNode regBody = objectMapper.readTree(reg.getResponse().getContentAsString());
        String jwt = regBody.path("accessToken").asString();

        // Additive eligibility contract on /api/v1/auth/me preserves existing fields & ignores tampered client headers/params
        mockMvc.perform(get("/api/v1/auth/me")
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + jwt)
                .header("X-Age-Band", "UNDER_18_SYNTHETIC_DEMO")
                .param("ageBand", "UNKNOWN_RESTRICTED"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.email").value("cr2adult@example.vn"))
            .andExpect(jsonPath("$.accountStatus").value("ACTIVE"))
            .andExpect(jsonPath("$.ageConfirmed18Plus").value(true))
            .andExpect(jsonPath("$.consents").isArray())
            .andExpect(jsonPath("$.eligibility.ageBand").value("ADULT_18_PLUS"))
            .andExpect(jsonPath("$.eligibility.isSyntheticDemo").value(false))
            .andExpect(jsonPath("$.eligibility.policyVersion").value("cr2-v1"))
            .andExpect(jsonPath("$.eligibility.capabilities.adultHealthCalculator").value(true))
            .andExpect(jsonPath("$.eligibility.capabilities.weightLossGoal").value(true))
            .andExpect(jsonPath("$.eligibility.capabilities.neutralNutritionLog").value(true))
            .andExpect(jsonPath("$.eligibility.capabilities.aiVisionScan").value(false))
            .andExpect(jsonPath("$.eligibility.capabilities.aiCompanion").value(false))
            .andExpect(jsonPath("$.eligibility.capabilities.guardianWorkflow").value(false));

        // Even with aiVisionConsentGranted=true, F09 remains 403 LOCKED
        mockMvc.perform(get("/api/v1/ai/assistant/messages")
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + jwt))
            .andExpect(status().isForbidden())
            .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_PROBLEM_JSON))
            .andExpect(jsonPath("$.errorCode").value("FORBIDDEN"));
    }

    private MvcResult registerRaw(
        String email,
        String password,
        String birthDate,
        boolean ageConfirmed,
        boolean coreConsent,
        Boolean aiConsent
    ) throws Exception {
        Map<String, Object> body = new java.util.LinkedHashMap<>();
        body.put("email", email);
        body.put("password", password);
        body.put("birthDate", birthDate);
        body.put("ageConfirmed18Plus", ageConfirmed);
        body.put("coreConsentGranted", coreConsent);
        if (aiConsent != null) {
            body.put("aiVisionConsentGranted", aiConsent);
        }
        return mockMvc.perform(post("/api/v1/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(body)))
            .andReturn();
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
