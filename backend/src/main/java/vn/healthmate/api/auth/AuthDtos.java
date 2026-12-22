package vn.healthmate.api.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import vn.healthmate.api.eligibility.AgeEligibilitySummary;

public final class AuthDtos {

    private AuthDtos() {}

    public record RegisterRequest(
        @NotBlank(message = "Email không được để trống.")
        @Email(message = "Định dạng email không hợp lệ.")
        @Size(max = 255, message = "Email tối đa 255 ký tự.")
        String email,

        @NotBlank(message = "Mật khẩu không được để trống.")
        @Size(min = 8, max = 128, message = "Mật khẩu phải từ 8 đến 128 ký tự.")
        String password,

        @NotNull(message = "Ngày sinh không được để trống.")
        LocalDate birthDate,

        @NotNull(message = "Bắt buộc xác nhận từ đủ 18 tuổi trở lên.")
        Boolean ageConfirmed18Plus,

        @NotNull(message = "Bắt buộc đồng ý điều khoản dịch vụ cốt lõi.")
        Boolean coreConsentGranted,

        Boolean aiVisionConsentGranted,

        @Size(max = 32, message = "Phiên bản chính sách tối đa 32 ký tự.")
        String policyVersion
    ) {
        public RegisterRequest {
            email = email == null ? null : email.trim();
        }
    }

    public record LoginRequest(
        @NotBlank(message = "Email không được để trống.")
        @Email(message = "Định dạng email không hợp lệ.")
        String email,

        @NotBlank(message = "Mật khẩu không được để trống.")
        @Size(min = 1, max = 128, message = "Mật khẩu không hợp lệ.")
        String password
    ) {
        public LoginRequest {
            email = email == null ? null : email.trim();
        }
    }

    public record ConsentSummary(
        ConsentPurpose purpose,
        String policyVersion,
        boolean granted,
        Instant recordedAt
    ) {}

    public record UserSummary(
        Long id,
        String email,
        AccountStatus accountStatus,
        boolean ageConfirmed18Plus,
        List<ConsentSummary> consents,
        AgeEligibilitySummary eligibility
    ) {}

    public record AuthResponse(
        String accessToken,
        String tokenType,
        long expiresInSeconds,
        UserSummary user
    ) {}
}
