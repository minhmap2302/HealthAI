package vn.healthmate.api.eligibility;

import jakarta.annotation.PostConstruct;
import java.time.Clock;
import java.time.LocalDate;
import java.time.Period;
import java.util.Arrays;
import java.util.Locale;
import org.springframework.core.env.Environment;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import vn.healthmate.api.auth.AccountStatus;
import vn.healthmate.api.auth.AuthException;
import vn.healthmate.api.auth.UserEntity;
import vn.healthmate.api.eligibility.AgeEligibilitySummary.Capabilities;

@Component
public class AgeEligibilityPolicy {

    public static final String POLICY_VERSION = "cr2-v1";
    private static final String SYNTHETIC_EMAIL_SUFFIX = "@synthetic.local";
    private static final int MIN_ADULT_AGE = 18;
    private static final int MAX_VALID_AGE = 120;

    private static final Capabilities ADULT_V1_CAPABILITIES = new Capabilities(
        true,
        true,
        true,
        false,
        false,
        false
    );

    private static final Capabilities SYNTHETIC_UNDER_18_CAPABILITIES = new Capabilities(
        false,
        false,
        true,
        false,
        false,
        false
    );

    private final Clock clock;
    private final Environment environment;

    public AgeEligibilityPolicy(Clock clock, Environment environment) {
        this.clock = clock;
        this.environment = environment;
    }

    @PostConstruct
    void verifyProfileSafety() {
        if (hasActiveProfile("prod") && hasActiveProfile("demo-synthetic")) {
            throw new IllegalStateException(
                "Invalid profile combination: 'demo-synthetic' cannot be enabled when 'prod' is active."
            );
        }
    }

    public AgeEligibilitySummary evaluate(UserEntity user) {
        if (user == null || user.getAccountStatus() != AccountStatus.ACTIVE || user.getBirthDate() == null) {
            return AgeEligibilitySummary.unknownRestricted(POLICY_VERSION);
        }

        LocalDate today = LocalDate.now(clock);
        LocalDate birthDate = user.getBirthDate();
        if (birthDate.isAfter(today)) {
            return AgeEligibilitySummary.unknownRestricted(POLICY_VERSION);
        }

        int age = Period.between(birthDate, today).getYears();
        if (age < 0 || age > MAX_VALID_AGE) {
            return AgeEligibilitySummary.unknownRestricted(POLICY_VERSION);
        }

        if (age >= MIN_ADULT_AGE) {
            return new AgeEligibilitySummary(
                AgeBand.ADULT_18_PLUS,
                false,
                POLICY_VERSION,
                ADULT_V1_CAPABILITIES
            );
        }

        if (isSyntheticDemoEligible(user)) {
            return new AgeEligibilitySummary(
                AgeBand.UNDER_18_SYNTHETIC_DEMO,
                true,
                POLICY_VERSION,
                SYNTHETIC_UNDER_18_CAPABILITIES
            );
        }

        return AgeEligibilitySummary.unknownRestricted(POLICY_VERSION);
    }

    public void requireCapability(UserEntity user, Capability capability) {
        if (capability == null || !evaluate(user).isAllowed(capability)) {
            throw new AuthException(
                HttpStatus.FORBIDDEN,
                "FEATURE_RESTRICTED_FOR_AGE_GROUP",
                "Tính năng này không áp dụng cho nhóm tuổi hiện tại theo chính sách an toàn của CaloViet."
            );
        }
    }

    private boolean isSyntheticDemoEligible(UserEntity user) {
        if (hasActiveProfile("prod")) {
            return false;
        }
        if (!hasActiveProfile("demo-synthetic") && !hasActiveProfile("test")) {
            return false;
        }
        String email = user.getEmail();
        return email != null && email.toLowerCase(Locale.ROOT).endsWith(SYNTHETIC_EMAIL_SUFFIX);
    }

    private boolean hasActiveProfile(String targetProfile) {
        if (environment == null) {
            return false;
        }
        return Arrays.stream(environment.getActiveProfiles())
            .anyMatch(profile -> targetProfile.equalsIgnoreCase(profile));
    }
}
