package vn.healthmate.api.auth;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ConsentRecordRepository extends JpaRepository<ConsentRecordEntity, Long> {
    List<ConsentRecordEntity> findByUserIdOrderByRecordedAtAsc(Long userId);

    List<ConsentRecordEntity> findByUserIdOrderByRecordedAtDescIdDesc(Long userId);

    Optional<ConsentRecordEntity> findFirstByUserIdAndPurposeAndAssignmentIdOrderByRecordedAtDescIdDesc(
        Long userId,
        ConsentPurpose purpose,
        Long assignmentId
    );

    List<ConsentRecordEntity> findByUserIdAndPurposeAndAssignmentIdAndGrantedTrueAndRevokedAtIsNull(
        Long userId,
        ConsentPurpose purpose,
        Long assignmentId
    );
}
