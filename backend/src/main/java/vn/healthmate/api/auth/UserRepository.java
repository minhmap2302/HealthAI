package vn.healthmate.api.auth;

import jakarta.persistence.LockModeType;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface UserRepository extends JpaRepository<UserEntity, Long> {
    Optional<UserEntity> findByEmail(String email);
    boolean existsByEmail(String email);
    List<UserEntity> findByRoleAndAccountStatus(Role role, AccountStatus accountStatus);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT u FROM UserEntity u WHERE u.id = :id")
    Optional<UserEntity> findByIdForUpdate(@Param("id") Long id);

    @Query("""
        SELECT u FROM UserEntity u
        WHERE (:role IS NULL OR u.role = :role)
          AND (:status IS NULL OR u.accountStatus = :status)
          AND (:q IS NULL OR LOWER(u.email) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(COALESCE(u.displayName, '')) LIKE LOWER(CONCAT('%', :q, '%')))
    """)
    Page<UserEntity> searchOperationalUsers(
        @Param("role") Role role,
        @Param("status") AccountStatus status,
        @Param("q") String q,
        Pageable pageable
    );

    @Query(
        value = "SELECT COUNT(*) FROM coach_assignments WHERE client_id = :clientId AND status = 'ACTIVE'",
        nativeQuery = true
    )
    long countActiveCoachAssignmentsForClient(@Param("clientId") Long clientId);
}
