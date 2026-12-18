package vn.healthmate.api.auth;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ConsentRecordRepository extends JpaRepository<ConsentRecordEntity, Long> {
    List<ConsentRecordEntity> findByUserIdOrderByRecordedAtAsc(Long userId);
}
