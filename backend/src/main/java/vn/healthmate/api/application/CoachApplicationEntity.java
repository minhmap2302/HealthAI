package vn.healthmate.api.application;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Version;
import java.time.Instant;
import vn.healthmate.api.admin.ProfessionalCategory;

@Entity
@Table(name = "coach_applications")
public class CoachApplicationEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, columnDefinition = "ENUM('PENDING_REVIEW','APPROVED','REJECTED')")
    private CoachApplicationStatus status;

    @Enumerated(EnumType.STRING)
    @Column(name = "professional_category", nullable = false, columnDefinition = "ENUM('PERSONAL_TRAINER','FITNESS_COACH','NUTRITION_PROFESSIONAL')")
    private ProfessionalCategory professionalCategory;

    @Column(name = "bio", length = 500)
    private String bio;

    @Column(name = "qualifications_summary", nullable = false, length = 500)
    private String qualificationsSummary;

    @Column(name = "non_medical_scope_acknowledged", nullable = false)
    private boolean nonMedicalScopeAcknowledged;

    @Column(name = "submitted_at", nullable = false)
    private Instant submittedAt;

    @Column(name = "reviewed_by_admin_id")
    private Long reviewedByAdminId;

    @Column(name = "reviewed_at")
    private Instant reviewedAt;

    @Column(name = "review_note", length = 300)
    private String reviewNote;

    @Column(name = "rejection_reason", length = 300)
    private String rejectionReason;

    @Version
    @Column(name = "version", nullable = false)
    private long version;

    public Long getId() { return id; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public CoachApplicationStatus getStatus() { return status; }
    public void setStatus(CoachApplicationStatus status) { this.status = status; }
    public ProfessionalCategory getProfessionalCategory() { return professionalCategory; }
    public void setProfessionalCategory(ProfessionalCategory professionalCategory) { this.professionalCategory = professionalCategory; }
    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }
    public String getQualificationsSummary() { return qualificationsSummary; }
    public void setQualificationsSummary(String qualificationsSummary) { this.qualificationsSummary = qualificationsSummary; }
    public boolean isNonMedicalScopeAcknowledged() { return nonMedicalScopeAcknowledged; }
    public void setNonMedicalScopeAcknowledged(boolean nonMedicalScopeAcknowledged) { this.nonMedicalScopeAcknowledged = nonMedicalScopeAcknowledged; }
    public Instant getSubmittedAt() { return submittedAt; }
    public void setSubmittedAt(Instant submittedAt) { this.submittedAt = submittedAt; }
    public Long getReviewedByAdminId() { return reviewedByAdminId; }
    public void setReviewedByAdminId(Long reviewedByAdminId) { this.reviewedByAdminId = reviewedByAdminId; }
    public Instant getReviewedAt() { return reviewedAt; }
    public void setReviewedAt(Instant reviewedAt) { this.reviewedAt = reviewedAt; }
    public String getReviewNote() { return reviewNote; }
    public void setReviewNote(String reviewNote) { this.reviewNote = reviewNote; }
    public String getRejectionReason() { return rejectionReason; }
    public void setRejectionReason(String rejectionReason) { this.rejectionReason = rejectionReason; }
    public long getVersion() { return version; }
}
