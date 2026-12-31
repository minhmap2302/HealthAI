package vn.healthmate.api.assignment;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;

@Entity
@Table(name = "coach_assignments")
public class CoachAssignmentEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "coach_id", nullable = false)
    private Long coachId;

    @Column(name = "client_id", nullable = false)
    private Long clientId;

    @Column(name = "assigned_by_admin_id")
    private Long assignedByAdminId;

    @Enumerated(EnumType.STRING)
    @Column(name = "assignment_source", nullable = false, columnDefinition = "ENUM('ADMIN_PROPOSAL','COACH_REFERRAL')")
    private AssignmentSource assignmentSource = AssignmentSource.ADMIN_PROPOSAL;

    @Column(name = "referral_invitation_id")
    private Long referralInvitationId;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, columnDefinition = "ENUM('PROPOSED','ACTIVE','DECLINED','ENDED')")
    private AssignmentStatus status;

    @Column(name = "proposed_at", nullable = false)
    private Instant proposedAt;

    @Column(name = "activated_at")
    private Instant activatedAt;

    @Column(name = "ended_at")
    private Instant endedAt;

    @Column(name = "end_reason", length = 120)
    private String endReason;

    public Long getId() { return id; }
    public Long getCoachId() { return coachId; }
    public void setCoachId(Long coachId) { this.coachId = coachId; }
    public Long getClientId() { return clientId; }
    public void setClientId(Long clientId) { this.clientId = clientId; }
    public Long getAssignedByAdminId() { return assignedByAdminId; }
    public void setAssignedByAdminId(Long assignedByAdminId) { this.assignedByAdminId = assignedByAdminId; }
    public AssignmentSource getAssignmentSource() { return assignmentSource; }
    public void setAssignmentSource(AssignmentSource assignmentSource) { this.assignmentSource = assignmentSource; }
    public Long getReferralInvitationId() { return referralInvitationId; }
    public void setReferralInvitationId(Long referralInvitationId) { this.referralInvitationId = referralInvitationId; }
    public AssignmentStatus getStatus() { return status; }
    public void setStatus(AssignmentStatus status) { this.status = status; }
    public Instant getProposedAt() { return proposedAt; }
    public void setProposedAt(Instant proposedAt) { this.proposedAt = proposedAt; }
    public Instant getActivatedAt() { return activatedAt; }
    public void setActivatedAt(Instant activatedAt) { this.activatedAt = activatedAt; }
    public Instant getEndedAt() { return endedAt; }
    public void setEndedAt(Instant endedAt) { this.endedAt = endedAt; }
    public String getEndReason() { return endReason; }
    public void setEndReason(String endReason) { this.endReason = endReason; }
}
