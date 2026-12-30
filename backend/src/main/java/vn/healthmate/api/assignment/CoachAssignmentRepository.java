package vn.healthmate.api.assignment;

import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface CoachAssignmentRepository extends JpaRepository<CoachAssignmentEntity, Long> {

    boolean existsByClientIdAndStatus(Long clientId, AssignmentStatus status);

    boolean existsByCoachIdAndClientIdAndStatus(Long coachId, Long clientId, AssignmentStatus status);

    Optional<CoachAssignmentEntity> findByCoachIdAndClientIdAndStatus(
        Long coachId,
        Long clientId,
        AssignmentStatus status
    );

    List<CoachAssignmentEntity> findByClientIdOrderByProposedAtDescIdDesc(Long clientId);

    List<CoachAssignmentEntity> findByCoachIdAndStatusOrderByActivatedAtDescIdDesc(
        Long coachId,
        AssignmentStatus status
    );

    @Query("""
        SELECT a FROM CoachAssignmentEntity a
        WHERE (:status IS NULL OR a.status = :status)
          AND (:coachId IS NULL OR a.coachId = :coachId)
          AND (:clientId IS NULL OR a.clientId = :clientId)
        ORDER BY a.proposedAt DESC, a.id DESC
    """)
    Page<CoachAssignmentEntity> searchAssignments(
        @Param("status") AssignmentStatus status,
        @Param("coachId") Long coachId,
        @Param("clientId") Long clientId,
        Pageable pageable
    );
}
