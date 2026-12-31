package vn.healthmate.api.application;

import jakarta.persistence.LockModeType;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface CoachApplicationRepository extends JpaRepository<CoachApplicationEntity, Long> {

    @Query("SELECT a.userId FROM CoachApplicationEntity a WHERE a.id = :id")
    Optional<Long> findUserIdById(@Param("id") Long id);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT a FROM CoachApplicationEntity a WHERE a.id = :id")
    Optional<CoachApplicationEntity> findByIdForUpdate(@Param("id") Long id);

    boolean existsByUserIdAndStatus(Long userId, CoachApplicationStatus status);

    Optional<CoachApplicationEntity> findFirstByUserIdOrderBySubmittedAtDescIdDesc(Long userId);

    Optional<CoachApplicationEntity> findFirstByUserIdAndStatusOrderByReviewedAtDescIdDesc(
        Long userId,
        CoachApplicationStatus status
    );

    @Query("""
        SELECT a FROM CoachApplicationEntity a
        JOIN UserEntity u ON u.id = a.userId
        WHERE (:status IS NULL OR a.status = :status)
          AND (:q IS NULL OR LOWER(u.email) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(COALESCE(u.displayName, '')) LIKE LOWER(CONCAT('%', :q, '%')))
        ORDER BY a.submittedAt DESC, a.id DESC
    """)
    Page<CoachApplicationEntity> searchApplications(
        @Param("status") CoachApplicationStatus status,
        @Param("q") String q,
        Pageable pageable
    );
}
