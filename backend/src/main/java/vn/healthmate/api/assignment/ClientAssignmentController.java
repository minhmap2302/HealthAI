package vn.healthmate.api.assignment;

import jakarta.validation.Valid;
import java.util.UUID;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import vn.healthmate.api.assignment.AssignmentDtos.AssignmentConsentUpdateRequest;
import vn.healthmate.api.assignment.AssignmentDtos.AssignmentResponse;
import vn.healthmate.api.assignment.AssignmentDtos.ClientAssignmentsResponse;
import vn.healthmate.api.assignment.AssignmentDtos.DeclineAssignmentRequest;
import vn.healthmate.api.assignment.AssignmentDtos.EndAssignmentRequest;
import vn.healthmate.api.auth.CurrentUserPrincipal;

@RestController
@RequestMapping("/api/v1/assignments")
@PreAuthorize("hasRole('CLIENT')")
public class ClientAssignmentController {

    private final AssignmentService assignmentService;

    public ClientAssignmentController(AssignmentService assignmentService) {
        this.assignmentService = assignmentService;
    }

    @GetMapping("/me")
    public ResponseEntity<ClientAssignmentsResponse> getMyAssignments(
        @AuthenticationPrincipal CurrentUserPrincipal principal
    ) {
        return ResponseEntity.ok(assignmentService.getClientAssignments(principal));
    }

    @PostMapping("/{assignmentId}/accept")
    public ResponseEntity<AssignmentResponse> acceptAssignment(
        @PathVariable("assignmentId") Long assignmentId,
        @AuthenticationPrincipal CurrentUserPrincipal principal
    ) {
        return ResponseEntity.ok(
            assignmentService.acceptAssignment(assignmentId, principal, UUID.randomUUID().toString())
        );
    }

    @PostMapping("/{assignmentId}/decline")
    public ResponseEntity<AssignmentResponse> declineAssignment(
        @PathVariable("assignmentId") Long assignmentId,
        @Valid @RequestBody(required = false) DeclineAssignmentRequest request,
        @AuthenticationPrincipal CurrentUserPrincipal principal
    ) {
        return ResponseEntity.ok(
            assignmentService.declineAssignment(assignmentId, request, principal, UUID.randomUUID().toString())
        );
    }

    @PostMapping("/{assignmentId}/end")
    public ResponseEntity<AssignmentResponse> endAssignment(
        @PathVariable("assignmentId") Long assignmentId,
        @Valid @RequestBody(required = false) EndAssignmentRequest request,
        @AuthenticationPrincipal CurrentUserPrincipal principal
    ) {
        return ResponseEntity.ok(
            assignmentService.endAssignmentByClient(assignmentId, request, principal, UUID.randomUUID().toString())
        );
    }

    @PutMapping("/{assignmentId}/consent")
    public ResponseEntity<AssignmentResponse> updateConsent(
        @PathVariable("assignmentId") Long assignmentId,
        @Valid @RequestBody AssignmentConsentUpdateRequest request,
        @AuthenticationPrincipal CurrentUserPrincipal principal
    ) {
        return ResponseEntity.ok(
            assignmentService.updateAssignmentConsent(assignmentId, request, principal, UUID.randomUUID().toString())
        );
    }
}
