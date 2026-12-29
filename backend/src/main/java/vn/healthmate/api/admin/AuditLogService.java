package vn.healthmate.api.admin;

import java.time.Instant;
import org.springframework.stereotype.Service;

@Service
public class AuditLogService {

    private final AuditLogRepository auditLogRepository;

    public AuditLogService(AuditLogRepository auditLogRepository) {
        this.auditLogRepository = auditLogRepository;
    }

    public void record(
        Long actorUserId,
        String actorRole,
        String action,
        String targetType,
        String targetId,
        String requestId,
        Instant createdAt
    ) {
        AuditLogEntity entity = new AuditLogEntity();
        entity.setActorUserId(actorUserId);
        entity.setActorRole(actorRole);
        entity.setAction(action);
        entity.setTargetType(targetType);
        entity.setTargetId(targetId);
        entity.setRequestId(requestId);
        entity.setCreatedAt(createdAt);
        auditLogRepository.save(entity);
    }
}
