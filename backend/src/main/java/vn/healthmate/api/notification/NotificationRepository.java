package vn.healthmate.api.notification;

import java.time.Instant;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface NotificationRepository extends JpaRepository<NotificationEntity, Long> {

    boolean existsByRecipientUserIdAndDedupKey(Long recipientUserId, String dedupKey);

    long countByRecipientUserIdAndReadFalse(Long recipientUserId);

    Page<NotificationEntity> findByRecipientUserIdOrderByCreatedAtDescIdDesc(
        Long recipientUserId,
        Pageable pageable
    );

    Page<NotificationEntity> findByRecipientUserIdAndReadFalseOrderByCreatedAtDescIdDesc(
        Long recipientUserId,
        Pageable pageable
    );

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
        UPDATE NotificationEntity n
        SET n.read = true, n.readAt = :now
        WHERE n.recipientUserId = :recipientUserId
          AND n.read = false
    """)
    int markAllReadForRecipient(
        @Param("recipientUserId") Long recipientUserId,
        @Param("now") Instant now
    );
}
