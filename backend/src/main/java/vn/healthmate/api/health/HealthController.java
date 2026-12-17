package vn.healthmate.api.health;

import java.time.Instant;
import java.util.Map;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/health")
public class HealthController {

    @Value("${healthmate.features.f09-enabled:false}")
    private boolean f09Enabled;

    @Value("${healthmate.features.ai-mode:MOCK_ONLY}")
    private String aiMode;

    @GetMapping
    public Map<String, Object> health() {
        return Map.of(
            "status", "UP",
            "service", "healthmate-api",
            "aiMode", aiMode,
            "f09Status", f09Enabled ? "ENABLED" : "LOCKED",
            "v1Scope", "ADULT_18_PLUS_ONLY",
            "timestamp", Instant.now().toString()
        );
    }
}
