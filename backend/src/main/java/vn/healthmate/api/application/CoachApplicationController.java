package vn.healthmate.api.application;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import vn.healthmate.api.application.CoachApplicationDtos.ApplicantStatusResponse;
import vn.healthmate.api.application.CoachApplicationDtos.CoachApplicationResponse;
import vn.healthmate.api.application.CoachApplicationDtos.PublicCoachApplicationRequest;
import vn.healthmate.api.application.CoachApplicationDtos.UpgradeCoachApplicationRequest;
import vn.healthmate.api.auth.CurrentUserPrincipal;

@RestController
@RequestMapping("/api/v1/coach-applications")
public class CoachApplicationController {

    private final CoachApplicationService applicationService;

    public CoachApplicationController(CoachApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @PostMapping
    public ResponseEntity<CoachApplicationResponse> submitPublicApplication(
        @Valid @RequestBody PublicCoachApplicationRequest request,
        HttpServletRequest httpRequest
    ) {
        CoachApplicationResponse created = applicationService.submitPublicApplication(
            request,
            httpRequest.getRemoteAddr(),
            UUID.randomUUID().toString()
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PostMapping("/upgrade")
    @PreAuthorize("hasRole('CLIENT')")
    public ResponseEntity<CoachApplicationResponse> submitUpgradeApplication(
        @Valid @RequestBody UpgradeCoachApplicationRequest request,
        @AuthenticationPrincipal CurrentUserPrincipal principal
    ) {
        CoachApplicationResponse created = applicationService.submitUpgradeApplication(
            request,
            principal,
            UUID.randomUUID().toString()
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping("/me")
    @PreAuthorize("hasAnyRole('CLIENT', 'COACH')")
    public ResponseEntity<ApplicantStatusResponse> getMyStatus(
        @AuthenticationPrincipal CurrentUserPrincipal principal
    ) {
        return ResponseEntity.ok(applicationService.getMyStatus(principal));
    }
}
