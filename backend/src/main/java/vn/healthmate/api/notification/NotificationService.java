package vn.healthmate.api.notification;

import java.time.Clock;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import vn.healthmate.api.auth.AuthException;
import vn.healthmate.api.auth.CurrentUserPrincipal;

@Service
public class NotificationService {

    public record NotificationItem(
        Long id,
        NotificationEventType eventType,
        String referenceType,
        String referenceId,
        String titleVi,
        String bodyVi,
        boolean isRead,
        Instant readAt,
        Instant createdAt
    ) {}

    public record NotificationPageResponse(
        List<NotificationItem> items,
        int page,
        int size,
        long totalElements,
        int totalPages,
        long unreadCount
    ) {}

    private final NotificationRepository notificationRepository;
    private final Clock clock;

    public NotificationService(NotificationRepository notificationRepository, Clock clock) {
        this.notificationRepository = notificationRepository;
        this.clock = clock;
    }

    /**
     * Same-transaction notification persistence (ADJ-CR4-03).
     * Requires an active caller transaction so rollback leaves zero orphan notifications.
     */
    @Transactional(propagation = Propagation.MANDATORY)
    public void createInCurrentTransaction(
        Long recipientUserId,
        NotificationEventType eventType,
        String referenceType,
        String referenceId,
        String dedupKey,
        String titleVi,
        String bodyVi,
        Instant createdAt
    ) {
        if (notificationRepository.existsByRecipientUserIdAndDedupKey(recipientUserId, dedupKey)) {
            return;
        }
        NotificationEntity entity = new NotificationEntity();
        entity.setRecipientUserId(recipientUserId);
        entity.setEventType(eventType);
        entity.setReferenceType(referenceType);
        entity.setReferenceId(referenceId);
        entity.setDedupKey(dedupKey);
        entity.setTitleVi(titleVi);
        entity.setBodyVi(bodyVi);
        entity.setRead(false);
        entity.setReadAt(null);
        entity.setCreatedAt(createdAt.truncatedTo(ChronoUnit.SECONDS));
        notificationRepository.saveAndFlush(entity);
    }

    @Transactional(readOnly = true)
    public NotificationPageResponse listOwnNotifications(
        CurrentUserPrincipal principal,
        boolean unreadOnly,
        int page,
        int size
    ) {
        int safePage = Math.max(0, page);
        int safeSize = Math.min(Math.max(1, size), 50);
        PageRequest pageable = PageRequest.of(safePage, safeSize);
        Page<NotificationEntity> result = unreadOnly
            ? notificationRepository.findByRecipientUserIdAndReadFalseOrderByCreatedAtDescIdDesc(principal.userId(), pageable)
            : notificationRepository.findByRecipientUserIdOrderByCreatedAtDescIdDesc(principal.userId(), pageable);

        long unreadCount = notificationRepository.countByRecipientUserIdAndReadFalse(principal.userId());
        List<NotificationItem> items = result.getContent().stream().map(this::toItem).toList();
        return new NotificationPageResponse(
            items,
            result.getNumber(),
            result.getSize(),
            result.getTotalElements(),
            result.getTotalPages(),
            unreadCount
        );
    }

    @Transactional
    public NotificationItem markRead(Long notificationId, CurrentUserPrincipal principal) {
        NotificationEntity entity = notificationRepository.findById(notificationId)
            .orElseThrow(() -> new AuthException(
                HttpStatus.NOT_FOUND,
                "NOTIFICATION_NOT_FOUND",
                "Không tìm thấy thông báo được yêu cầu."
            ));
        if (!entity.getRecipientUserId().equals(principal.userId())) {
            throw new AuthException(
                HttpStatus.FORBIDDEN,
                "FORBIDDEN",
                "Bạn không có quyền truy cập thông báo này."
            );
        }
        if (!entity.isRead()) {
            entity.setRead(true);
            entity.setReadAt(clock.instant().truncatedTo(ChronoUnit.SECONDS));
            entity = notificationRepository.saveAndFlush(entity);
        }
        return toItem(entity);
    }

    @Transactional
    public void markAllRead(CurrentUserPrincipal principal) {
        notificationRepository.markAllReadForRecipient(
            principal.userId(),
            clock.instant().truncatedTo(ChronoUnit.SECONDS)
        );
    }

    private NotificationItem toItem(NotificationEntity e) {
        return new NotificationItem(
            e.getId(),
            e.getEventType(),
            e.getReferenceType(),
            e.getReferenceId(),
            e.getTitleVi(),
            e.getBodyVi(),
            e.isRead(),
            e.getReadAt(),
            e.getCreatedAt()
        );
    }
}
