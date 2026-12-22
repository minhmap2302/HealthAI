package vn.healthmate.api.eligibility;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.mock.env.MockEnvironment;
import vn.healthmate.api.auth.AccountStatus;
import vn.healthmate.api.auth.AuthException;
import vn.healthmate.api.auth.UserEntity;

class AgeEligibilityPolicyTests {

    private static final Clock FIXED_CLOCK = Clock.fixed(Instant.parse("2026-12-20T08:00:00Z"), ZoneOffset.UTC);

    @Test
    void cr2Ac03Adult18PlusReceivesV1CapabilitiesWithAiVisionAndCompanionLocked() {
        AgeEligibilityPolicy policy = policyWithProfiles(FIXED_CLOCK, "local");
        UserEntity exact18 = activeUser("adult18@example.vn", LocalDate.of(2008, 12, 20));

        AgeEligibilitySummary summary = policy.evaluate(exact18);

        assertThat(summary.ageBand()).isEqualTo(AgeBand.ADULT_18_PLUS);
        assertThat(summary.isSyntheticDemo()).isFalse();
        assertThat(summary.policyVersion()).isEqualTo(AgeEligibilityPolicy.POLICY_VERSION);
        assertThat(summary.capabilities().adultHealthCalculator()).isTrue();
        assertThat(summary.capabilities().weightLossGoal()).isTrue();
        assertThat(summary.capabilities().neutralNutritionLog()).isTrue();
        assertThat(summary.capabilities().aiVisionScan()).isFalse();
        assertThat(summary.capabilities().aiCompanion()).isFalse();
        assertThat(summary.capabilities().guardianWorkflow()).isFalse();
    }

    @Test
    void cr2Ac03AgeBandTransitionsDynamicallyFromClockOn18thBirthday() {
        UserEntity user = activeUser("turning18@synthetic.local", LocalDate.of(2008, 12, 21));

        AgeEligibilityPolicy dayBeforePolicy = policyWithProfiles(
            Clock.fixed(Instant.parse("2026-12-20T12:00:00Z"), ZoneOffset.UTC),
            "demo-synthetic"
        );
        AgeEligibilitySummary dayBefore = dayBeforePolicy.evaluate(user);
        assertThat(dayBefore.ageBand()).isEqualTo(AgeBand.UNDER_18_SYNTHETIC_DEMO);
        assertThat(dayBefore.isSyntheticDemo()).isTrue();
        assertThat(dayBefore.capabilities().adultHealthCalculator()).isFalse();
        assertThat(dayBefore.capabilities().weightLossGoal()).isFalse();
        assertThat(dayBefore.capabilities().neutralNutritionLog()).isTrue();

        AgeEligibilityPolicy birthdayPolicy = policyWithProfiles(
            Clock.fixed(Instant.parse("2026-12-21T00:00:01Z"), ZoneOffset.UTC),
            "demo-synthetic"
        );
        AgeEligibilitySummary onBirthday = birthdayPolicy.evaluate(user);
        assertThat(onBirthday.ageBand()).isEqualTo(AgeBand.ADULT_18_PLUS);
        assertThat(onBirthday.isSyntheticDemo()).isFalse();
        assertThat(onBirthday.capabilities().adultHealthCalculator()).isTrue();
        assertThat(onBirthday.capabilities().weightLossGoal()).isTrue();
    }

    @Test
    void cr2Ac04NullFutureOver120OrInactiveUserFailsClosedToUnknownRestricted() {
        AgeEligibilityPolicy policy = policyWithProfiles(FIXED_CLOCK, "demo-synthetic");

        UserEntity nullBirthDate = activeUser("nullbd@example.vn", null);
        UserEntity futureBirthDate = activeUser("future@example.vn", LocalDate.of(2027, 1, 1));
        UserEntity over120 = activeUser("ancient@example.vn", LocalDate.of(1900, 1, 1));
        UserEntity deletedUser = activeUser("deleted@example.vn", LocalDate.of(1995, 5, 5));
        deletedUser.setAccountStatus(AccountStatus.DELETED);

        for (UserEntity candidate : new UserEntity[] { null, nullBirthDate, futureBirthDate, over120, deletedUser }) {
            AgeEligibilitySummary summary = policy.evaluate(candidate);
            assertThat(summary.ageBand()).isEqualTo(AgeBand.UNKNOWN_RESTRICTED);
            assertThat(summary.isSyntheticDemo()).isFalse();
            assertThat(summary.capabilities().adultHealthCalculator()).isFalse();
            assertThat(summary.capabilities().weightLossGoal()).isFalse();
            assertThat(summary.capabilities().neutralNutritionLog()).isFalse();
            assertThat(summary.capabilities().aiVisionScan()).isFalse();
            assertThat(summary.capabilities().aiCompanion()).isFalse();
            assertThat(summary.capabilities().guardianWorkflow()).isFalse();
        }
    }

    @Test
    void cr2Ac05SyntheticUnder18IsolatedFromNonSyntheticAndProdProfiles() {
        UserEntity syntheticMinor = activeUser("teen@synthetic.local", LocalDate.of(2012, 6, 15));
        UserEntity regularMinor = activeUser("teen@example.vn", LocalDate.of(2012, 6, 15));

        // Non-synthetic profile (e.g. local/prod) MUST fail closed even for @synthetic.local email
        AgeEligibilityPolicy localPolicy = policyWithProfiles(FIXED_CLOCK, "local");
        assertThat(localPolicy.evaluate(syntheticMinor).ageBand()).isEqualTo(AgeBand.UNKNOWN_RESTRICTED);

        AgeEligibilityPolicy prodPolicy = policyWithProfiles(FIXED_CLOCK, "prod");
        assertThat(prodPolicy.evaluate(syntheticMinor).ageBand()).isEqualTo(AgeBand.UNKNOWN_RESTRICTED);

        // Even with demo-synthetic active, non-@synthetic.local minor MUST fail closed
        AgeEligibilityPolicy demoPolicy = policyWithProfiles(FIXED_CLOCK, "demo-synthetic");
        assertThat(demoPolicy.evaluate(regularMinor).ageBand()).isEqualTo(AgeBand.UNKNOWN_RESTRICTED);
        assertThat(demoPolicy.evaluate(syntheticMinor).ageBand()).isEqualTo(AgeBand.UNDER_18_SYNTHETIC_DEMO);

        // prod + demo-synthetic MUST fail fast on startup
        AgeEligibilityPolicy unsafeCombined = policyWithProfiles(FIXED_CLOCK, "prod", "demo-synthetic");
        assertThatThrownBy(unsafeCombined::verifyProfileSafety)
            .isInstanceOf(IllegalStateException.class)
            .hasMessageContaining("demo-synthetic");
    }

    @Test
    void cr2Ac08And09RequireCapabilityThrows403FeatureRestrictedForAgeGroup() {
        AgeEligibilityPolicy policy = policyWithProfiles(FIXED_CLOCK, "demo-synthetic");
        UserEntity syntheticMinor = activeUser("teen@synthetic.local", LocalDate.of(2012, 6, 15));

        // Allowed neutral log does not throw
        policy.requireCapability(syntheticMinor, Capability.NEUTRAL_NUTRITION_LOG);

        // Disallowed adult calculator / weight loss / AI companion throw 403 FEATURE_RESTRICTED_FOR_AGE_GROUP
        for (Capability denied : new Capability[] {
            Capability.ADULT_HEALTH_CALCULATOR,
            Capability.WEIGHT_LOSS_GOAL,
            Capability.AI_VISION_SCAN,
            Capability.AI_COMPANION,
            Capability.GUARDIAN_WORKFLOW
        }) {
            assertThatThrownBy(() -> policy.requireCapability(syntheticMinor, denied))
                .isInstanceOf(AuthException.class)
                .satisfies(ex -> {
                    AuthException authEx = (AuthException) ex;
                    assertThat(authEx.getStatus()).isEqualTo(HttpStatus.FORBIDDEN);
                    assertThat(authEx.getErrorCode()).isEqualTo("FEATURE_RESTRICTED_FOR_AGE_GROUP");
                });
        }
    }

    private static AgeEligibilityPolicy policyWithProfiles(Clock clock, String... profiles) {
        MockEnvironment env = new MockEnvironment();
        env.setActiveProfiles(profiles);
        return new AgeEligibilityPolicy(clock, env);
    }

    private static UserEntity activeUser(String email, LocalDate birthDate) {
        UserEntity user = new UserEntity();
        user.setEmail(email);
        user.setBirthDate(birthDate);
        user.setAccountStatus(AccountStatus.ACTIVE);
        return user;
    }
}
