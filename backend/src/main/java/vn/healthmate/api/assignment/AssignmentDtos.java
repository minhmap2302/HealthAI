package vn.healthmate.api.assignment;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.Instant;
import java.util.List;
import vn.healthmate.api.admin.ProfessionalCategory;
import vn.healthmate.api.auth.ConsentPurpose;

public final class AssignmentDtos {

    private AssignmentDtos() {}

    public record ProposeAssignmentRequest(
        @NotNull(message = "Vui lòng chọn Huấn luyện viên.")
        @Min(value = 1, message = "Mã Huấn luyện viên không hợp lệ.")
        Long coachId,

        @NotNull(message = "Vui lòng chọn Khách hàng.")
        @Min(value = 1, message = "Mã Khách hàng không hợp lệ.")
        Long clientId,

        Boolean replaceActive
    ) {}

    public record EndAssignmentRequest(
        @Size(max = 120, message = "Lý do kết thúc không được vượt quá 120 ký tự.")
        String reason
    ) {}

    public record DeclineAssignmentRequest(
        @Size(max = 120, message = "Lý do từ chối không được vượt quá 120 ký tự.")
        String reason
    ) {}

    public record AssignmentConsentUpdateRequest(
        @NotNull(message = "Vui lòng xác định rõ trạng thái đồng ý chia sẻ dữ liệu.")
        Boolean granted,

        @NotBlank(message = "Phiên bản chính sách đồng ý là bắt buộc.")
        @Size(max = 32, message = "Phiên bản chính sách không được vượt quá 32 ký tự.")
        String policyVersion
    ) {}

    public record AssignmentResponse(
        Long id,
        Long coachId,
        String coachDisplayName,
        String coachEmail,
        ProfessionalCategory coachCategory,
        Long clientId,
        String clientDisplayName,
        String clientEmail,
        Long assignedByAdminId,
        AssignmentStatus status,
        Instant proposedAt,
        Instant activatedAt,
        Instant endedAt,
        String endReason,
        boolean dataSharingConsentGranted,
        Instant consentRecordedAt,
        String consentPolicyVersion
    ) {}

    public record AdminAssignmentPageResponse(
        List<AssignmentResponse> items,
        int page,
        int size,
        long totalElements,
        int totalPages
    ) {}

    public record ClientAssignmentsResponse(
        String clientBusinessState,
        AssignmentResponse activeAssignment,
        List<AssignmentResponse> pendingAssignments,
        List<AssignmentResponse> historicalAssignments
    ) {}

    public record ConsentRecordItem(
        Long id,
        ConsentPurpose purpose,
        Long assignmentId,
        String policyVersion,
        boolean granted,
        Instant recordedAt,
        Instant revokedAt
    ) {}

    public record ConsentHistoryResponse(
        List<ConsentRecordItem> items
    ) {}

    public record AuthorizedCoachClientItem(
        Long assignmentId,
        Long clientId,
        String clientDisplayName,
        String clientEmail,
        Instant activatedAt,
        boolean dataSharingConsentGranted,
        Instant consentGrantedAt
    ) {}

    public record AuthorizedCoachClientListResponse(
        List<AuthorizedCoachClientItem> items,
        int total
    ) {}

    public record CoachClientAccessCheckResponse(
        boolean authorized,
        Long assignmentId,
        Long clientId,
        String clientDisplayName,
        Instant activatedAt,
        Instant historicalVisibilityBoundary,
        boolean dataSharingConsentGranted,
        String consentPolicyVersion
    ) {}
}
