package vn.healthmate.api.referral;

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
import vn.healthmate.api.auth.CurrentUserPrincipal;
import vn.healthmate.api.referral.ReferralDtos.CoachReferralPageResponse;
import vn.healthmate.api.referral.ReferralDtos.CreateReferralRequest;
import vn.healthmate.api.referral.ReferralDtos.CreateReferralResponse;
import vn.healthmate.api.referral.ReferralDtos.ReferralSummaryItem;

@RestController
@RequestMapping("/api/v1/coach/referrals")
@PreAuthorize("hasRole('COACH')")
public class CoachReferralController {

    private final CoachReferralService referralService;

    public CoachReferralController(CoachReferralService referralService) {
        this.referralService = referralService;
    }

    @GetMapping
    public ResponseEntity<CoachReferralPageResponse> listReferrals(
        @AuthenticationPrincipal CurrentUserPrincipal principal,
        @RequestParam(name = "status", required = false) ReferralStatus status,
        @RequestParam(name = "page", defaultValue = "0") int page,
        @RequestParam(name = "size", defaultValue = "20") int size
    ) {
        return ResponseEntity.ok(referralService.listCoachReferrals(principal, status, page, size));
    }

    @PostMapping
    public ResponseEntity<CreateReferralResponse> createReferral(
        @Valid @RequestBody(required = false) CreateReferralRequest request,
        @AuthenticationPrincipal CurrentUserPrincipal principal
    ) {
        CreateReferralResponse created = referralService.createReferral(
            request,
            principal,
            UUID.randomUUID().toString()
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PostMapping("/{referralId}/revoke")
    public ResponseEntity<ReferralSummaryItem> revokeReferral(
        @PathVariable("referralId") Long referralId,
        @AuthenticationPrincipal CurrentUserPrincipal principal
    ) {
        return ResponseEntity.ok(
            referralService.revokeReferral(referralId, principal, UUID.randomUUID().toString())
        );
    }
}
