package vn.healthmate.api.application;

import jakarta.validation.Valid;
import java.util.UUID;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import vn.healthmate.api.application.CoachApplicationDtos.AdminCoachApplicationPageResponse;
import vn.healthmate.api.application.CoachApplicationDtos.ApproveCoachApplicationRequest;
import vn.healthmate.api.application.CoachApplicationDtos.CoachApplicationResponse;
import vn.healthmate.api.application.CoachApplicationDtos.RejectCoachApplicationRequest;
import vn.healthmate.api.auth.CurrentUserPrincipal;

@RestController
@RequestMapping("/api/v1/admin/coach-applications")
@PreAuthorize("hasRole('ADMIN')")
public class AdminCoachApplicationController {

    private final CoachApplicationService applicationService;

    public AdminCoachApplicationController(CoachApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @GetMapping
    public ResponseEntity<AdminCoachApplicationPageResponse> listApplications(
        @RequestParam(name = "status", required = false) CoachApplicationStatus status,
        @RequestParam(name = "q", required = false) String q,
        @RequestParam(name = "page", defaultValue = "0") int page,
        @RequestParam(name = "size", defaultValue = "20") int size
    ) {
        return ResponseEntity.ok(applicationService.listAdminApplications(status, q, page, size));
    }

    @GetMapping("/{applicationId}")
    public ResponseEntity<CoachApplicationResponse> getDetail(
        @PathVariable("applicationId") Long applicationId
    ) {
        return ResponseEntity.ok(applicationService.getAdminApplicationDetail(applicationId));
    }

    @PostMapping("/{applicationId}/approve")
    public ResponseEntity<CoachApplicationResponse> approve(
        @PathVariable("applicationId") Long applicationId,
        @Valid @RequestBody(required = false) ApproveCoachApplicationRequest request,
        @AuthenticationPrincipal CurrentUserPrincipal principal
    ) {
        return ResponseEntity.ok(
            applicationService.approveApplication(applicationId, request, principal, UUID.randomUUID().toString())
        );
    }

    @PostMapping("/{applicationId}/reject")
    public ResponseEntity<CoachApplicationResponse> reject(
        @PathVariable("applicationId") Long applicationId,
        @Valid @RequestBody RejectCoachApplicationRequest request,
        @AuthenticationPrincipal CurrentUserPrincipal principal
    ) {
        return ResponseEntity.ok(
            applicationService.rejectApplication(applicationId, request, principal, UUID.randomUUID().toString())
        );
    }
}
