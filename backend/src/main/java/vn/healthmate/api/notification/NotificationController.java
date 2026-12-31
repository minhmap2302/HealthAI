package vn.healthmate.api.notification;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import vn.healthmate.api.auth.CurrentUserPrincipal;
import vn.healthmate.api.notification.NotificationService.NotificationItem;
import vn.healthmate.api.notification.NotificationService.NotificationPageResponse;

@RestController
@RequestMapping("/api/v1/notifications")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @GetMapping
    public ResponseEntity<NotificationPageResponse> listOwnNotifications(
        @AuthenticationPrincipal CurrentUserPrincipal principal,
        @RequestParam(name = "unreadOnly", defaultValue = "false") boolean unreadOnly,
        @RequestParam(name = "page", defaultValue = "0") int page,
        @RequestParam(name = "size", defaultValue = "20") int size
    ) {
        return ResponseEntity.ok(notificationService.listOwnNotifications(principal, unreadOnly, page, size));
    }

    @PatchMapping("/{notificationId}/read")
    public ResponseEntity<NotificationItem> markNotificationRead(
        @PathVariable("notificationId") Long notificationId,
        @AuthenticationPrincipal CurrentUserPrincipal principal
    ) {
        return ResponseEntity.ok(notificationService.markRead(notificationId, principal));
    }

    @PostMapping("/read-all")
    public ResponseEntity<Void> markAllNotificationsRead(
        @AuthenticationPrincipal CurrentUserPrincipal principal
    ) {
        notificationService.markAllRead(principal);
        return ResponseEntity.noContent().build();
    }
}
