package vn.healthmate.api.privacy;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import vn.healthmate.api.assignment.AssignmentDtos.ConsentHistoryResponse;
import vn.healthmate.api.assignment.AssignmentService;
import vn.healthmate.api.auth.CurrentUserPrincipal;

@RestController
@RequestMapping("/api/v1/privacy/consents")
@PreAuthorize("hasRole('CLIENT')")
public class ClientPrivacyConsentController {

    private final AssignmentService assignmentService;

    public ClientPrivacyConsentController(AssignmentService assignmentService) {
        this.assignmentService = assignmentService;
    }

    @GetMapping
    public ResponseEntity<ConsentHistoryResponse> listMyConsents(
        @AuthenticationPrincipal CurrentUserPrincipal principal
    ) {
        return ResponseEntity.ok(assignmentService.listClientConsents(principal));
    }
}
