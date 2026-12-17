package vn.healthmate.api.ai.adapter;

import java.util.List;
import org.springframework.stereotype.Component;

/**
 * Deterministic G0 Bootstrap mock adapter.
 * Zero external network calls; never fabricates authoritative calories or nutrition values.
 */
@Component
public class MockAiVisionAdapter implements AiVisionPort {

    @Override
    public VisionRecognitionResult analyzeSanitizedImage(byte[] sanitizedImageBytes, String mimeType) {
        return new VisionRecognitionResult(
            "MOCK_UNAVAILABLE_USE_MANUAL",
            "MOCK_ONLY",
            List.of(),
            List.of(),
            List.of("Chế độ G0 Bootstrap chỉ dùng Mock AI (chưa kết nối nhà cung cấp AI thực tế)."),
            true
        );
    }
}
