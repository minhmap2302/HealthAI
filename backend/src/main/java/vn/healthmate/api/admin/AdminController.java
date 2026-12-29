package vn.healthmate.api.admin;

import jakarta.validation.Valid;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import vn.healthmate.api.admin.AdminDtos.AdminUserPageResponse;
import vn.healthmate.api.admin.AdminDtos.AdminUserSummary;
import vn.healthmate.api.admin.AdminDtos.ProvisionCoachRequest;
import vn.healthmate.api.admin.AdminDtos.ProvisionCoachResponse;
import vn.healthmate.api.admin.AdminDtos.UpdateUserStatusRequest;
import vn.healthmate.api.auth.AccountStatus;
import vn.healthmate.api.auth.CurrentUserPrincipal;
import vn.healthmate.api.auth.Role;

@RestController
@RequestMapping("/api/v1/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @PostMapping("/coaches")
    public ResponseEntity<ProvisionCoachResponse> provisionCoach(
        @Valid @RequestBody ProvisionCoachRequest request,
        @AuthenticationPrincipal CurrentUserPrincipal principal
    ) {
        ProvisionCoachResponse response = adminService.provisionCoach(
            request,
            principal,
            UUID.randomUUID().toString()
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/users")
    public ResponseEntity<AdminUserPageResponse> listUsers(
        @RequestParam(name = "role", required = false) Role role,
        @RequestParam(name = "status", required = false) AccountStatus status,
        @RequestParam(name = "q", required = false) String q,
        @RequestParam(name = "page", defaultValue = "0") int page,
        @RequestParam(name = "size", defaultValue = "20") int size
    ) {
        return ResponseEntity.ok(adminService.listUsers(role, status, q, page, size));
    }

    @PatchMapping("/users/{userId}/status")
    public ResponseEntity<AdminUserSummary> updateUserStatus(
        @PathVariable("userId") Long userId,
        @Valid @RequestBody UpdateUserStatusRequest request,
        @AuthenticationPrincipal CurrentUserPrincipal principal
    ) {
        AdminUserSummary updated = adminService.updateUserStatus(
            userId,
            request,
            principal,
            UUID.randomUUID().toString()
        );
        return ResponseEntity.ok(updated);
    }
}
