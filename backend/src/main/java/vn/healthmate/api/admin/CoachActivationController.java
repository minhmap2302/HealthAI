package vn.healthmate.api.admin;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.util.UUID;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import vn.healthmate.api.admin.AdminDtos.ActivateCoachRequest;
import vn.healthmate.api.admin.AdminDtos.ActivateCoachResponse;

@RestController
@RequestMapping("/api/v1/auth")
public class CoachActivationController {

    private final AdminService adminService;

    public CoachActivationController(AdminService adminService) {
        this.adminService = adminService;
    }

    @PostMapping("/activate-invite")
    public ResponseEntity<ActivateCoachResponse> activateInvite(
        @Valid @RequestBody ActivateCoachRequest request,
        HttpServletRequest httpRequest
    ) {
        ActivateCoachResponse response = adminService.activateCoachInvite(
            request,
            httpRequest.getRemoteAddr(),
            UUID.randomUUID().toString()
        );
        return ResponseEntity.ok(response);
    }
}
