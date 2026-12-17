package vn.healthmate.api.ai.adapter;

public interface AiVisionPort {
    VisionRecognitionResult analyzeSanitizedImage(byte[] sanitizedImageBytes, String mimeType);
}
