package vn.healthmate.api.assignment;

import jakarta.validation.Valid;
import java.util.UUID;
import org.springframework.http.HttpStatus;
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
import vn.healthmate.api.assignment.AssignmentDtos.AdminAssignmentPageResponse;
import vn.healthmate.api.assignment.AssignmentDtos.AssignmentResponse;
import vn.healthmate.api.assignment.AssignmentDtos.EndAssignmentRequest;
import vn.healthmate.api.assignment.AssignmentDtos.ProposeAssignmentRequest;
import vn.healthmate.api.auth.CurrentUserPrincipal;

@RestController
@RequestMapping("/api/v1/admin/assignments")
@PreAuthorize("hasRole('ADMIN')")
public class AdminAssignmentController {

    private final AssignmentService assignmentService;

    public AdminAssignmentController(AssignmentService assignmentService) {
        this.assignmentService = assignmentService;
    }

    @GetMapping
    public ResponseEntity<AdminAssignmentPageResponse> listAssignments(
        @RequestParam(name = "status", required = false) AssignmentStatus status,
        @RequestParam(name = "coachId", required = false) Long coachId,
        @RequestParam(name = "clientId", required = false) Long clientId,
        @RequestParam(name = "page", defaultValue = "0") int page,
        @RequestParam(name = "size", defaultValue = "20") int size
    ) {
        return ResponseEntity.ok(
            assignmentService.listAdminAssignments(status, coachId, clientId, page, size)
        );
    }

    @PostMapping
    public ResponseEntity<AssignmentResponse> proposeAssignment(
        @Valid @RequestBody ProposeAssignmentRequest request,
        @AuthenticationPrincipal CurrentUserPrincipal principal
    ) {
        AssignmentResponse created = assignmentService.proposeAssignment(
            request,
            principal,
            UUID.randomUUID().toString()
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PostMapping("/{assignmentId}/end")
    public ResponseEntity<AssignmentResponse> endAssignment(
        @PathVariable("assignmentId") Long assignmentId,
        @Valid @RequestBody(required = false) EndAssignmentRequest request,
        @AuthenticationPrincipal CurrentUserPrincipal principal
    ) {
        AssignmentResponse ended = assignmentService.endAssignmentByAdmin(
            assignmentId,
            request,
            principal,
            UUID.randomUUID().toString()
        );
        return ResponseEntity.ok(ended);
    }
}
