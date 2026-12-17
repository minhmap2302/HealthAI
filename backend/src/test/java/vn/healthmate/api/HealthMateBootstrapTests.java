package vn.healthmate.api;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import vn.healthmate.api.ai.adapter.AiVisionPort;
import vn.healthmate.api.ai.adapter.VisionRecognitionResult;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class HealthMateBootstrapTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private AiVisionPort aiVisionPort;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Test
    void healthEndpointIsPublicAndReportsLockedF09AndMockAi() throws Exception {
        mockMvc.perform(get("/api/v1/health"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("UP"))
            .andExpect(jsonPath("$.aiMode").value("MOCK_ONLY"))
            .andExpect(jsonPath("$.f09Status").value("LOCKED"))
            .andExpect(jsonPath("$.v1Scope").value("ADULT_18_PLUS_ONLY"));
    }

    @Test
    void actuatorHealthIsPublic() throws Exception {
        mockMvc.perform(get("/actuator/health"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("UP"));
    }

    @Test
    void protectedAndF09EndpointsDenyUnauthorizedAccessWithRfc7807() throws Exception {
        for (String path : new String[] {"/api/v1/profile", "/api/v1/diary/entries", "/api/v1/ai/assistant/messages"}) {
            mockMvc.perform(get(path))
                .andExpect(status().isUnauthorized())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_PROBLEM_JSON))
                .andExpect(jsonPath("$.status").value(401))
                .andExpect(jsonPath("$.errorCode").value("UNAUTHORIZED"))
                .andExpect(jsonPath("$.requestId").isNotEmpty())
                .andExpect(jsonPath("$.messageVi").isNotEmpty());
        }
    }

    @Test
    void mockAiAdapterIsDeterministicAndOffline() {
        VisionRecognitionResult res = aiVisionPort.analyzeSanitizedImage(new byte[] {1, 2, 3}, "image/png");
        assertThat(res.mode()).isEqualTo("MOCK_ONLY");
        assertThat(res.manualFallbackAvailable()).isTrue();
        assertThat(res.dishCandidates()).isEmpty();
    }

    @Test
    void isolatedFlywayBootstrapTestMigrationExecuted() {
        String label = jdbcTemplate.queryForObject(
            "SELECT probe_label FROM bootstrap_flyway_probe WHERE id = 1",
            String.class
        );
        assertThat(label).isEqualTo("FLYWAY_TEST_VERIFIED");
    }
}
