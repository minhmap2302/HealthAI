package vn.healthmate.api.eligibility;

public record AgeEligibilitySummary(
    AgeBand ageBand,
    boolean isSyntheticDemo,
    String policyVersion,
    Capabilities capabilities
) {

    public record Capabilities(
        boolean adultHealthCalculator,
        boolean weightLossGoal,
        boolean neutralNutritionLog,
        boolean aiVisionScan,
        boolean aiCompanion,
        boolean guardianWorkflow
    ) {
        public static final Capabilities ALL_DISABLED = new Capabilities(false, false, false, false, false, false);

        public boolean isAllowed(Capability capability) {
            if (capability == null) {
                return false;
            }
            return switch (capability) {
                case ADULT_HEALTH_CALCULATOR -> adultHealthCalculator;
                case WEIGHT_LOSS_GOAL -> weightLossGoal;
                case NEUTRAL_NUTRITION_LOG -> neutralNutritionLog;
                case AI_VISION_SCAN -> aiVisionScan;
                case AI_COMPANION -> aiCompanion;
                case GUARDIAN_WORKFLOW -> guardianWorkflow;
            };
        }
    }

    public boolean isAllowed(Capability capability) {
        return capabilities != null && capabilities.isAllowed(capability);
    }

    public static AgeEligibilitySummary unknownRestricted(String policyVersion) {
        return new AgeEligibilitySummary(
            AgeBand.UNKNOWN_RESTRICTED,
            false,
            policyVersion,
            Capabilities.ALL_DISABLED
        );
    }
}
