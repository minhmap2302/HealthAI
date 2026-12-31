package vn.healthmate.api.referral;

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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import vn.healthmate.api.auth.CurrentUserPrincipal;
import vn.healthmate.api.referral.ReferralDtos.RedeemReferralRequest;
import vn.healthmate.api.referral.ReferralDtos.RedeemReferralResponse;
import vn.healthmate.api.referral.ReferralDtos.ReferralValidationResponse;

@RestController
@RequestMapping("/api/v1/referrals")
public class PublicReferralController {

    private final CoachReferralService referralService;

    public PublicReferralController(CoachReferralService referralService) {
        this.referralService = referralService;
    }

    @GetMapping("/validate")
    public ResponseEntity<ReferralValidationResponse> validateToken(
        @RequestParam(name = "token") String token,
        HttpServletRequest httpRequest
    ) {
        return ResponseEntity.ok(referralService.validatePublicToken(token, httpRequest.getRemoteAddr()));
    }

    @PostMapping("/redeem")
    @PreAuthorize("hasRole('CLIENT')")
    public ResponseEntity<RedeemReferralResponse> redeemToken(
        @Valid @RequestBody RedeemReferralRequest request,
        @AuthenticationPrincipal CurrentUserPrincipal principal
    ) {
        RedeemReferralResponse redeemed = referralService.redeemForExistingClient(
            request,
            principal,
            UUID.randomUUID().toString()
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(redeemed);
    }
}
