package vn.healthmate.api.assignment;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import vn.healthmate.api.assignment.AssignmentDtos.AuthorizedCoachClientListResponse;
import vn.healthmate.api.assignment.AssignmentDtos.CoachClientAccessCheckResponse;
import vn.healthmate.api.auth.CurrentUserPrincipal;

@RestController
@RequestMapping("/api/v1/coach/clients")
@PreAuthorize("hasRole('COACH')")
public class CoachClientController {

    private final AssignmentService assignmentService;

    public CoachClientController(AssignmentService assignmentService) {
        this.assignmentService = assignmentService;
    }

    @GetMapping
    public ResponseEntity<AuthorizedCoachClientListResponse> listAuthorizedClients(
        @AuthenticationPrincipal CurrentUserPrincipal principal
    ) {
        return ResponseEntity.ok(assignmentService.listAuthorizedCoachClients(principal));
    }

    @GetMapping("/{clientId}/access-check")
    public ResponseEntity<CoachClientAccessCheckResponse> checkClientAccess(
        @PathVariable("clientId") Long clientId,
        @AuthenticationPrincipal CurrentUserPrincipal principal
    ) {
        return ResponseEntity.ok(assignmentService.checkCoachClientAccess(clientId, principal));
    }
}
