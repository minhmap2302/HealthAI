package vn.healthmate.api.admin;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;

@Entity
@Table(name = "coach_profiles")
public class CoachProfileEntity {

    @Id
    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Enumerated(EnumType.STRING)
    @Column(
        name = "professional_category",
        nullable = false,
        columnDefinition = "ENUM('PERSONAL_TRAINER','FITNESS_COACH','NUTRITION_PROFESSIONAL')"
    )
    private ProfessionalCategory professionalCategory;

    @Column(name = "bio", length = 500)
    private String bio;

    @Column(name = "non_medical_scope_acknowledged", nullable = false)
    private boolean nonMedicalScopeAcknowledged;

    @Column(name = "acknowledged_at")
    private Instant acknowledgedAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public ProfessionalCategory getProfessionalCategory() { return professionalCategory; }
    public void setProfessionalCategory(ProfessionalCategory professionalCategory) { this.professionalCategory = professionalCategory; }
    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }
    public boolean isNonMedicalScopeAcknowledged() { return nonMedicalScopeAcknowledged; }
    public void setNonMedicalScopeAcknowledged(boolean nonMedicalScopeAcknowledged) { this.nonMedicalScopeAcknowledged = nonMedicalScopeAcknowledged; }
    public Instant getAcknowledgedAt() { return acknowledgedAt; }
    public void setAcknowledgedAt(Instant acknowledgedAt) { this.acknowledgedAt = acknowledgedAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}
