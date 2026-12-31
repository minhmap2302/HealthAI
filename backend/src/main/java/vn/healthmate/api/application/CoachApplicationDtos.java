package vn.healthmate.api.application;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import vn.healthmate.api.admin.ProfessionalCategory;
import vn.healthmate.api.auth.AccountStatus;

public final class CoachApplicationDtos {

    private CoachApplicationDtos() {}

    public record PublicCoachApplicationRequest(
        @NotBlank(message = "Email không được để trống.")
        @Email(message = "Định dạng email không hợp lệ.")
        @Size(max = 255, message = "Email tối đa 255 ký tự.")
        String email,

        @NotBlank(message = "Mật khẩu không được để trống.")
        @Size(min = 8, max = 72, message = "Mật khẩu phải từ 8 đến 72 ký tự.")
        String password,

        @NotBlank(message = "Họ tên hiển thị không được để trống.")
        @Size(max = 120, message = "Họ tên hiển thị tối đa 120 ký tự.")
        String displayName,

        @NotNull(message = "Ngày sinh không được để trống.")
        LocalDate birthDate,

        @NotNull(message = "Bắt buộc xác nhận từ đủ 18 tuổi trở lên.")
        Boolean ageConfirmed18Plus,

        @NotNull(message = "Bắt buộc đồng ý điều khoản dịch vụ cốt lõi.")
        Boolean coreConsentGranted,

        @NotNull(message = "Vui lòng chọn lĩnh vực chuyên môn.")
        ProfessionalCategory professionalCategory,

        @Size(max = 500, message = "Giới thiệu ngắn tối đa 500 ký tự.")
        String bio,

        @NotBlank(message = "Vui lòng mô tả kinh nghiệm và chứng chỉ phi lâm sàng.")
        @Size(min = 10, max = 500, message = "Mô tả kinh nghiệm phải từ 10 đến 500 ký tự.")
        String qualificationsSummary,

        @NotNull(message = "Bắt buộc cam kết phạm vi hỗ trợ phi y khoa.")
        Boolean nonMedicalScopeAcknowledged
    ) {}

    public record UpgradeCoachApplicationRequest(
        @NotNull(message = "Vui lòng chọn lĩnh vực chuyên môn.")
        ProfessionalCategory professionalCategory,

        @Size(max = 500, message = "Giới thiệu ngắn tối đa 500 ký tự.")
        String bio,

        @NotBlank(message = "Vui lòng mô tả kinh nghiệm và chứng chỉ phi lâm sàng.")
        @Size(min = 10, max = 500, message = "Mô tả kinh nghiệm phải từ 10 đến 500 ký tự.")
        String qualificationsSummary,

        @NotNull(message = "Bắt buộc cam kết phạm vi hỗ trợ phi y khoa.")
        Boolean nonMedicalScopeAcknowledged
    ) {}

    public record CoachApplicationResponse(
        Long id,
        Long userId,
        String applicantEmail,
        String applicantDisplayName,
        AccountStatus applicantAccountStatus,
        CoachApplicationStatus status,
        ProfessionalCategory professionalCategory,
        String bio,
        String qualificationsSummary,
        boolean nonMedicalScopeAcknowledged,
        Instant submittedAt,
        Long reviewedByAdminId,
        Instant reviewedAt,
        String reviewNote,
        String rejectionReason
    ) {}

    public record ApplicantStatusResponse(
        boolean hasApplication,
        boolean canSubmitNewApplication,
        Instant nextEligibleAt,
        CoachApplicationResponse latestApplication
    ) {}

    public record AdminCoachApplicationPageResponse(
        List<CoachApplicationResponse> items,
        int page,
        int size,
        long totalElements,
        int totalPages
    ) {}

    public record ApproveCoachApplicationRequest(
        @Size(max = 300, message = "Ghi chú phê duyệt tối đa 300 ký tự.")
        String reviewNote
    ) {}

    public record RejectCoachApplicationRequest(
        @NotBlank(message = "Vui lòng nhập lý do từ chối.")
        @Size(min = 5, max = 300, message = "Lý do từ chối phải từ 5 đến 300 ký tự.")
        String rejectionReason
    ) {}
}
