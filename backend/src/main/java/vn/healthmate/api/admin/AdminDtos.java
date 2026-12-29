package vn.healthmate.api.admin;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import vn.healthmate.api.auth.AccountStatus;
import vn.healthmate.api.auth.Role;

public final class AdminDtos {

    private AdminDtos() {}

    public record ProvisionCoachRequest(
        @NotBlank(message = "Email không được để trống.")
        @Email(message = "Định dạng email không hợp lệ.")
        @Size(max = 255, message = "Email tối đa 255 ký tự.")
        String email,

        @NotBlank(message = "Tên hiển thị không được để trống.")
        @Size(max = 120, message = "Tên hiển thị tối đa 120 ký tự.")
        String displayName,

        LocalDate birthDate,

        @NotNull(message = "Vui lòng chọn nhóm chuyên môn của Coach.")
        ProfessionalCategory professionalCategory,

        @Size(max = 500, message = "Giới thiệu ngắn tối đa 500 ký tự.")
        String bio
    ) {
        public ProvisionCoachRequest {
            email = email == null ? null : email.trim();
            displayName = displayName == null ? null : displayName.trim();
            bio = (bio == null || bio.isBlank()) ? null : bio.trim();
        }
    }

    public record ProvisionCoachResponse(
        Long coachUserId,
        String email,
        String displayName,
        ProfessionalCategory professionalCategory,
        String bio,
        AccountStatus accountStatus,
        Instant invitationExpiresAt,
        String oneTimeActivationToken,
        String invitationToken,
        String activationPath
    ) {}

    public record ActivateCoachRequest(
        @NotBlank(message = "Mã kích hoạt không được để trống.")
        @Size(max = 256, message = "Mã kích hoạt không hợp lệ.")
        String token,

        @NotBlank(message = "Mật khẩu không được để trống.")
        @Size(min = 8, max = 128, message = "Mật khẩu phải từ 8 đến 128 ký tự.")
        String password,

        @Size(max = 120, message = "Tên hiển thị tối đa 120 ký tự.")
        String displayName,

        LocalDate birthDate,

        @NotNull(message = "Bắt buộc xác nhận phạm vi phi y tế trước khi kích hoạt tài khoản Coach.")
        Boolean nonMedicalScopeAcknowledged
    ) {
        public ActivateCoachRequest {
            token = token == null ? null : token.trim();
            displayName = (displayName == null || displayName.isBlank()) ? null : displayName.trim();
        }
    }

    public record ActivateCoachResponse(
        Long userId,
        String email,
        String displayName,
        Role role,
        AccountStatus accountStatus,
        ProfessionalCategory professionalCategory,
        boolean nonMedicalScopeAcknowledged,
        Instant acknowledgedAt,
        String messageVi
    ) {}

    public record AdminUserSummary(
        Long id,
        String email,
        String displayName,
        Role role,
        AccountStatus accountStatus,
        boolean mustChangePassword,
        Instant createdAt,
        ProfessionalCategory professionalCategory,
        Boolean nonMedicalScopeAcknowledged
    ) {}

    public record AdminUserPageResponse(
        List<AdminUserSummary> items,
        int page,
        int size,
        long totalElements,
        int totalPages
    ) {}

    public record UpdateUserStatusRequest(
        @NotNull(message = "Trạng thái tài khoản không được để trống.")
        AccountStatus status,

        @Size(max = 200, message = "Lý do tối đa 200 ký tự.")
        String reason
    ) {
        public UpdateUserStatusRequest {
            reason = (reason == null || reason.isBlank()) ? null : reason.trim();
        }
    }
}
