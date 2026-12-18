package vn.healthmate.api.auth;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AuthSecurityEventRepository extends JpaRepository<AuthSecurityEventEntity, Long> {
    List<AuthSecurityEventEntity> findByEventTypeAndTokenFamilyId(String eventType, String tokenFamilyId);
}
