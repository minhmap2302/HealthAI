package vn.healthmate.api.referral;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.Instant;
import java.util.List;
import vn.healthmate.api.admin.ProfessionalCategory;
import vn.healthmate.api.assignment.AssignmentSource;

public final class ReferralDtos {

    private ReferralDtos() {}

    public record CreateReferralRequest(
        @Min(value = 1, message = "Thời hạn hiệu lực tối thiểu là 1 giờ.")
        @Max(value = 168, message = "Thời hạn hiệu lực tối đa là 168 giờ (7 ngày).")
        Integer expiresInHours,

        @Size(max = 160, message = "Ghi chú tối đa 160 ký tự.")
        String note
    ) {}

    public record CreateReferralResponse(
        Long id,
        ReferralStatus status,
        String codeHint,
        String note,
        Instant expiresAt,
        Instant createdAt,
        String referralToken,
        String referralPath
    ) {}

    public record ReferralSummaryItem(
        Long id,
        ReferralStatus status,
        String codeHint,
        String note,
        Instant expiresAt,
        Instant usedAt,
        Instant revokedAt,
        Instant createdAt
    ) {}

    public record CoachReferralPageResponse(
        List<ReferralSummaryItem> items,
        int page,
        int size,
        long totalElements,
        int totalPages,
        int activeCount,
        int maxActiveAllowed
    ) {}

    public record ReferralValidationResponse(
        boolean valid,
        String coachDisplayName,
        ProfessionalCategory coachCategory,
        Instant expiresAt
    ) {}

    public record RedeemReferralRequest(
        @NotBlank(message = "Vui lòng nhập mã giới thiệu.")
        @Size(min = 16, max = 256, message = "Mã giới thiệu không hợp lệ.")
        String referralToken
    ) {}

    public record RedeemReferralResponse(
        Long assignmentId,
        String assignmentStatus,
        AssignmentSource assignmentSource,
        String coachDisplayName,
        ProfessionalCategory coachCategory,
        boolean dataSharingConsentGranted,
        String messageVi
    ) {}
}
