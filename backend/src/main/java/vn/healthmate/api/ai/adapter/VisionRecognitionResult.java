package vn.healthmate.api.ai.adapter;

import java.util.List;

public record VisionRecognitionResult(
    String recognitionStatus,
    String mode,
    List<String> dishCandidates,
    List<String> ingredientCandidates,
    List<String> uncertainties,
    boolean manualFallbackAvailable
) {}
