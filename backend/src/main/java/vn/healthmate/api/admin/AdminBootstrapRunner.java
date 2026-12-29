package vn.healthmate.api.admin;

import java.nio.charset.StandardCharsets;
import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.time.Period;
import java.time.format.DateTimeParseException;
import java.util.Locale;
import java.util.UUID;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import vn.healthmate.api.auth.AccountStatus;
import vn.healthmate.api.auth.AuthProperties;
import vn.healthmate.api.auth.Role;
import vn.healthmate.api.auth.UserEntity;
import vn.healthmate.api.auth.UserRepository;

@Component
public class AdminBootstrapRunner implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(AdminBootstrapRunner.class);
    private static final int MIN_ADULT_AGE = 18;
    private static final int MAX_VALID_AGE = 120;

    private final AuthProperties authProperties;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuditLogService auditLogService;
    private final Clock clock;

    public AdminBootstrapRunner(
        AuthProperties authProperties,
        UserRepository userRepository,
        PasswordEncoder passwordEncoder,
        AuditLogService auditLogService,
        Clock clock
    ) {
        this.authProperties = authProperties;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.auditLogService = auditLogService;
        this.clock = clock;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        bootstrapIfConfigured();
    }

    @Transactional
    public boolean bootstrapIfConfigured() {
        AuthProperties.AdminBootstrap cfg = authProperties.getAdminBootstrap();
        String rawEmail = cfg.getEmail();
        if (rawEmail == null || rawEmail.isBlank()) {
            log.info("Admin bootstrap disabled (ADMIN_BOOTSTRAP_EMAIL not configured).");
            return false;
        }

        String normalizedEmail = rawEmail.trim().toLowerCase(Locale.ROOT);
        if (userRepository.existsByEmail(normalizedEmail)) {
            log.info("Admin bootstrap skipped (account already exists).");
            return false;
        }

        String passwordHash = resolvePasswordHash(cfg);
        if (passwordHash == null) {
            log.warn("Admin bootstrap skipped (no ADMIN_BOOTSTRAP_PASSWORD or ADMIN_BOOTSTRAP_PASSWORD_HASH configured).");
            return false;
        }

        LocalDate birthDate = parseAndValidateAdultBirthDate(cfg.getBirthDate());
        Instant now = clock.instant();

        String displayName = (cfg.getDisplayName() == null || cfg.getDisplayName().isBlank())
            ? "System Administrator"
            : cfg.getDisplayName().trim();
        if (displayName.length() > 120) {
            displayName = displayName.substring(0, 120);
        }

        UserEntity admin = new UserEntity();
        admin.setEmail(normalizedEmail);
        admin.setPasswordHash(passwordHash);
        admin.setDisplayName(displayName);
        admin.setRole(Role.ADMIN);
        admin.setMustChangePassword(true);
        admin.setBirthDate(birthDate);
        admin.setAgeConfirmed18Plus(true);
        admin.setAccountStatus(AccountStatus.ACTIVE);
        admin.setCreatedAt(now);
        admin.setUpdatedAt(now);

        try {
            UserEntity saved = userRepository.saveAndFlush(admin);
            auditLogService.record(
                saved.getId(),
                Role.ADMIN.name(),
                "ADMIN_BOOTSTRAPPED",
                "USER",
                String.valueOf(saved.getId()),
                UUID.randomUUID().toString(),
                now
            );
            log.info("Admin bootstrap completed userId={}", saved.getId());
            return true;
        } catch (DataIntegrityViolationException ex) {
            log.info("Admin bootstrap skipped due to concurrent creation.");
            return false;
        }
    }

    private String resolvePasswordHash(AuthProperties.AdminBootstrap cfg) {
        String configuredHash = cfg.getPasswordHash();
        if (configuredHash != null && !configuredHash.isBlank()) {
            String trimmed = configuredHash.trim();
            if (!(trimmed.startsWith("$2a$") || trimmed.startsWith("$2b$") || trimmed.startsWith("$2y$"))
                || trimmed.length() < 60) {
                throw new IllegalStateException("ADMIN_BOOTSTRAP_PASSWORD_HASH must be a valid BCrypt hash.");
            }
            return trimmed;
        }
        String rawPassword = cfg.getPassword();
        if (rawPassword == null || rawPassword.isBlank()) {
            return null;
        }
        if (rawPassword.length() < 8 || rawPassword.getBytes(StandardCharsets.UTF_8).length > 72) {
            throw new IllegalStateException("ADMIN_BOOTSTRAP_PASSWORD must be 8..72 UTF-8 bytes.");
        }
        return passwordEncoder.encode(rawPassword);
    }

    private LocalDate parseAndValidateAdultBirthDate(String rawBirthDate) {
        LocalDate birthDate;
        try {
            birthDate = (rawBirthDate == null || rawBirthDate.isBlank())
                ? LocalDate.of(1990, 1, 1)
                : LocalDate.parse(rawBirthDate.trim());
        } catch (DateTimeParseException ex) {
            throw new IllegalStateException("ADMIN_BOOTSTRAP_BIRTH_DATE must be a valid ISO-8601 date.", ex);
        }
        LocalDate today = LocalDate.now(clock);
        if (birthDate.isAfter(today)) {
            throw new IllegalStateException("ADMIN_BOOTSTRAP_BIRTH_DATE cannot be in the future.");
        }
        int age = Period.between(birthDate, today).getYears();
        if (age < MIN_ADULT_AGE || age > MAX_VALID_AGE) {
            throw new IllegalStateException("ADMIN_BOOTSTRAP_BIRTH_DATE must satisfy 18+ adult eligibility policy.");
        }
        return birthDate;
    }
}
