import { useCallback, useEffect, useState } from 'react';
import { formatProfessionalCategory } from '../api/adminClient';
import {
  acceptClientAssignment,
  COACH_CONSENT_POLICY_VERSION,
  declineClientAssignment,
  endClientAssignment,
  fetchClientAssignments,
  fetchClientConsentHistory,
  formatAssignmentStatusLabel,
  formatConsentPurposeLabel,
  formatDateTimeVi,
  updateAssignmentConsent,
  type AssignmentResponse,
  type AssignmentStatus,
  type ClientAssignmentsResponse,
  type ConsentRecordItem
} from '../api/assignmentClient';
import { ApiProblemError, isSessionRevokedError } from '../api/authClient';
import { redeemReferralToken } from '../api/referralClient';
import { useOptionalAuth } from '../auth/AuthContext';
import {
  Badge,
  BentoPanel,
  Button,
  CheckboxTile,
  EmptyState,
  FormField,
  LoadingPanel,
  ModalDialog,
  NotificationBanner,
  StateBanner,
  TextInput,
  type BadgeTone
} from './ui/Primitives';

function statusBadgeTone(status: AssignmentStatus): BadgeTone {
  switch (status) {
    case 'ACTIVE':
      return 'success';
    case 'PROPOSED':
      return 'warning';
    case 'DECLINED':
      return 'error';
    case 'ENDED':
    default:
      return 'neutral';
  }
}

/**
 * Client Coach Connection & Explicit Data-Sharing Consent Section (embedded in /profile & /settings).
 * - Two-axis model: accepting an assignment NEVER auto-grants COACH_DATA_SHARING consent.
 * - Consent checkbox is strictly unchecked (false) by default and requires explicit confirmation click.
 * - Preserves full independent Client access when no Coach is active.
 */
export function ClientCoachConnectionSection() {
  const auth = useOptionalAuth();
  const accessToken = auth?.accessToken ?? null;
  const handleSessionRevoked = auth?.handleSessionRevoked;
  const refreshCurrentUser = auth?.refreshCurrentUser;

  const [data, setData] = useState<ClientAssignmentsResponse | null>(null);
  const [consentHistory, setConsentHistory] = useState<ConsentRecordItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ tone: 'success' | 'info' | 'error'; message: string } | null>(null);

  // Explicit consent checkbox state — ALWAYS defaults to false (never pre-checked)
  const [consentChecked, setConsentChecked] = useState(false);
  const [consentSubmitting, setConsentSubmitting] = useState(false);

  // Accept busy tracking (prevent duplicate submissions)
  const [acceptingId, setAcceptingId] = useState<number | null>(null);

  // Decline proposal modal
  const [declineTarget, setDeclineTarget] = useState<AssignmentResponse | null>(null);
  const [declineReason, setDeclineReason] = useState('');
  const [declineSubmitting, setDeclineSubmitting] = useState(false);
  const [declineError, setDeclineError] = useState<string | null>(null);

  // End active assignment modal
  const [endTarget, setEndTarget] = useState<AssignmentResponse | null>(null);
  const [endReason, setEndReason] = useState('');
  const [endSubmitting, setEndSubmitting] = useState(false);
  const [endError, setEndError] = useState<string | null>(null);

  // Revoke consent confirmation modal
  const [revokeModalOpen, setRevokeModalOpen] = useState(false);
  const [revokeError, setRevokeError] = useState<string | null>(null);

  // HM-CR-004: Existing Client referral code redemption (creates PROPOSED only)
  const [referralCodeInput, setReferralCodeInput] = useState('');
  const [redeemingReferral, setRedeemingReferral] = useState(false);
  const [referralRedeemError, setReferralRedeemError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    if (!accessToken) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setLoadError(null);
    try {
      const [assignmentsRes, historyRes] = await Promise.all([
        fetchClientAssignments(accessToken),
        fetchClientConsentHistory(accessToken).catch(() => ({ items: [] as ConsentRecordItem[] }))
      ]);
      setData(assignmentsRes);
      setConsentHistory(historyRes.items);
      if (!assignmentsRes.activeAssignment?.dataSharingConsentGranted) {
        setConsentChecked(false);
      }
    } catch (err) {
      if (isSessionRevokedError(err)) {
        handleSessionRevoked?.(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      if (err instanceof ApiProblemError) {
        setLoadError(err.messageVi);
      } else {
        setLoadError(
          'Không thể kết nối máy chủ dịch vụ — vui lòng kiểm tra kết nối và tải lại thông tin phân công.'
        );
      }
    } finally {
      setLoading(false);
    }
  }, [accessToken, handleSessionRevoked]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  async function handleAcceptProposal(proposal: AssignmentResponse) {
    if (!accessToken || acceptingId !== null) return;
    setAcceptingId(proposal.id);
    setFeedback(null);
    try {
      const updated = await acceptClientAssignment(accessToken, proposal.id);
      // Explicitly keep consent checkbox unchecked after acceptance (Invariant #6 & #7)
      setConsentChecked(false);
      setFeedback({
        tone: 'success',
        message: updated.dataSharingConsentGranted
          ? 'Đã chấp nhận phân công Huấn luyện viên.'
          : 'Đã chấp nhận phân công Huấn luyện viên. Quyền chia sẻ dữ liệu sức khỏe hiện đang TẮT mặc định — bạn có thể tự quyết định bật ở bước riêng bên dưới.'
      });
      await Promise.all([loadData(), refreshCurrentUser?.()]);
    } catch (err) {
      if (isSessionRevokedError(err)) {
        handleSessionRevoked?.(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      setFeedback({
        tone: 'error',
        message:
          err instanceof ApiProblemError
            ? err.messageVi
            : 'Không thể chấp nhận phân công lúc này. Vui lòng thử lại.'
      });
    } finally {
      setAcceptingId(null);
    }
  }

  function openDeclineModal(proposal: AssignmentResponse) {
    setDeclineTarget(proposal);
    setDeclineReason('');
    setDeclineError(null);
  }

  async function handleConfirmDecline() {
    if (!accessToken || !declineTarget || declineSubmitting) return;
    setDeclineSubmitting(true);
    setDeclineError(null);
    try {
      await declineClientAssignment(accessToken, declineTarget.id, {
        reason: declineReason.trim() || undefined
      });
      setDeclineTarget(null);
      setFeedback({
        tone: 'info',
        message:
          'Bạn đã từ chối đề xuất phân công. Tài khoản của bạn tiếp tục hoạt động ở Chế độ Độc lập.'
      });
      await Promise.all([loadData(), refreshCurrentUser?.()]);
    } catch (err) {
      if (isSessionRevokedError(err)) {
        setDeclineTarget(null);
        handleSessionRevoked?.(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      setDeclineError(
        err instanceof ApiProblemError
          ? err.messageVi
          : 'Không thể từ chối đề xuất lúc này. Vui lòng thử lại.'
      );
    } finally {
      setDeclineSubmitting(false);
    }
  }

  async function handleGrantConsent() {
    const active = data?.activeAssignment;
    if (!accessToken || !active || !consentChecked || consentSubmitting) return;

    setConsentSubmitting(true);
    setFeedback(null);
    try {
      const updated = await updateAssignmentConsent(accessToken, active.id, {
        granted: true,
        policyVersion: COACH_CONSENT_POLICY_VERSION
      });
      setFeedback({
        tone: 'success',
        message: updated.dataSharingConsentGranted
          ? 'Đã bật chia sẻ dữ liệu sức khỏe với Huấn luyện viên. Bạn có thể thu hồi quyền này bất kỳ lúc nào.'
          : 'Trạng thái chia sẻ dữ liệu đã được cập nhật từ máy chủ.'
      });
      await loadData();
    } catch (err) {
      if (isSessionRevokedError(err)) {
        handleSessionRevoked?.(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      setFeedback({
        tone: 'error',
        message:
          err instanceof ApiProblemError
            ? err.messageVi
            : 'Không thể bật quyền chia sẻ dữ liệu lúc này. Vui lòng thử lại.'
      });
    } finally {
      setConsentSubmitting(false);
    }
  }

  async function handleConfirmRevokeConsent() {
    const active = data?.activeAssignment;
    if (!accessToken || !active || consentSubmitting) return;

    setConsentSubmitting(true);
    setRevokeError(null);
    try {
      await updateAssignmentConsent(accessToken, active.id, {
        granted: false,
        policyVersion: COACH_CONSENT_POLICY_VERSION
      });
      setRevokeModalOpen(false);
      setConsentChecked(false);
      setFeedback({
        tone: 'info',
        message:
          'Đã thu hồi quyền chia sẻ dữ liệu. Huấn luyện viên không còn quyền xem dữ liệu sức khỏe của bạn ngay lập tức.'
      });
      await loadData();
    } catch (err) {
      if (isSessionRevokedError(err)) {
        setRevokeModalOpen(false);
        handleSessionRevoked?.(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      setRevokeError(
        err instanceof ApiProblemError
          ? err.messageVi
          : 'Không thể thu hồi quyền chia sẻ dữ liệu lúc này. Vui lòng thử lại.'
      );
    } finally {
      setConsentSubmitting(false);
    }
  }

  function openEndModal(active: AssignmentResponse) {
    setEndTarget(active);
    setEndReason('');
    setEndError(null);
  }

  async function handleRedeemReferralCode() {
    const trimmed = referralCodeInput.trim();
    if (!accessToken || !trimmed || redeemingReferral) return;
    setRedeemingReferral(true);
    setReferralRedeemError(null);
    setFeedback(null);
    try {
      const res = await redeemReferralToken(accessToken, trimmed);
      setReferralCodeInput('');
      setFeedback({
        tone: 'success',
        message:
          res.messageVi ||
          'Đã áp dụng mã giới thiệu và tạo đề xuất kết nối mới. Hãy xác nhận chấp nhận phân công và tự quyết định quyền chia sẻ dữ liệu bên dưới.'
      });
      await loadData();
    } catch (err) {
      if (isSessionRevokedError(err)) {
        handleSessionRevoked?.(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      setReferralRedeemError(
        err instanceof ApiProblemError
          ? err.messageVi
          : 'Không thể áp dụng mã giới thiệu lúc này. Vui lòng kiểm tra lại mã và thử lại.'
      );
    } finally {
      setRedeemingReferral(false);
    }
  }

  async function handleConfirmEndAssignment() {
    if (!accessToken || !endTarget || endSubmitting) return;

    setEndSubmitting(true);
    setEndError(null);
    try {
      await endClientAssignment(accessToken, endTarget.id, {
        reason: endReason.trim() || undefined
      });
      setEndTarget(null);
      setConsentChecked(false);
      setFeedback({
        tone: 'info',
        message:
          'Đã kết thúc đồng hành với Huấn luyện viên. Quyền chia sẻ dữ liệu đã được thu hồi ngay lập tức và bạn đã quay về Chế độ Độc lập.'
      });
      await Promise.all([loadData(), refreshCurrentUser?.()]);
    } catch (err) {
      if (isSessionRevokedError(err)) {
        setEndTarget(null);
        handleSessionRevoked?.(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      setEndError(
        err instanceof ApiProblemError
          ? err.messageVi
          : 'Không thể kết thúc đồng hành lúc này. Vui lòng thử lại.'
      );
    } finally {
      setEndSubmitting(false);
    }
  }

  if (!accessToken) {
    return null;
  }

  const activeAssignment = data?.activeAssignment ?? null;
  const pendingAssignments = data?.pendingAssignments ?? [];
  const historicalAssignments = data?.historicalAssignments ?? [];
  const isAssigned = data?.clientBusinessState === 'CLIENT_ASSIGNED' && activeAssignment !== null;

  return (
    <section aria-label="Kết nối Huấn luyện viên và quyền chia sẻ dữ liệu" className="space-y-5">
      {feedback && (
        <NotificationBanner tone={feedback.tone} onDismiss={() => setFeedback(null)}>
          {feedback.message}
        </NotificationBanner>
      )}

      {loadError ? (
        <StateBanner
          kind="error"
          title="Không thể tải thông tin phân công Huấn luyện viên"
          message={loadError}
          action={
            <Button variant="secondary" size="sm" onClick={() => void loadData()}>
              Thử lại
            </Button>
          }
        />
      ) : loading ? (
        <div className="flex justify-center py-4">
          <LoadingPanel
            title="Đang tải trạng thái phân công..."
            description="Hệ thống đang kiểm tra quan hệ đồng hành và quyền chia sẻ dữ liệu của bạn."
          />
        </div>
      ) : (
        <>
          {/* Current Coaching Relationship Status */}
          <BentoPanel variant="elevated" orbital="corner" className="p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-cv-gold)]">
                  Kết nối Huấn luyện viên &amp; Quyền riêng tư
                </p>
                <h2 className="text-[18px] font-semibold text-white">
                  Trạng thái đồng hành hiện tại
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={isAssigned ? 'success' : 'neutral'}>
                  {isAssigned ? 'Đang đồng hành cùng Huấn luyện viên' : 'Chế độ Độc lập'}
                </Badge>
                <Button variant="secondary" size="sm" onClick={() => void loadData()} disabled={loading}>
                  Làm mới
                </Button>
              </div>
            </div>

            {activeAssignment ? (
              <div className="space-y-5">
                {/* Active Coach Summary */}
                <div className="rounded-[14px] border border-[#2D2D2D] bg-[#0B0B0B]/90 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[15px] font-semibold text-white">
                        {activeAssignment.coachDisplayName || `Huấn luyện viên #${activeAssignment.coachId}`}
                      </span>
                      <Badge tone="success">Đang đồng hành</Badge>
                    </div>
                    {activeAssignment.coachEmail && (
                      <p className="text-[13px] text-[#B0B0B0] truncate">{activeAssignment.coachEmail}</p>
                    )}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[#9E9E9E]">
                      {activeAssignment.coachCategory && (
                        <span>Chuyên môn: {formatProfessionalCategory(activeAssignment.coachCategory)}</span>
                      )}
                      <span className="cv-tabular">
                        Bắt đầu đồng hành: <strong className="text-[#D4D4D4]">{formatDateTimeVi(activeAssignment.activatedAt)}</strong>
                      </span>
                    </div>
                  </div>

                  <div className="shrink-0">
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => openEndModal(activeAssignment)}
                      disabled={endSubmitting || consentSubmitting}
                    >
                      Kết thúc đồng hành
                    </Button>
                  </div>
                </div>

                {/* Separate Explicit Health-Data Sharing Consent Box */}
                <div className="rounded-[14px] border border-[#343434] bg-[#101010] p-4 sm:p-5 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <h3 className="text-[15px] font-semibold text-white">
                        Quyền chia sẻ dữ liệu sức khỏe với Huấn luyện viên
                      </h3>
                      <p id="coach-consent-scope-desc" className="text-[13px] text-[#B0B0B0] leading-relaxed">
                        Quyền chia sẻ tách biệt hoàn toàn với việc chấp nhận phân công. Khi bạn chủ động bật,
                        Huấn luyện viên chỉ được xem hồ sơ sức khỏe, nhật ký bữa ăn đã xác nhận, tổng hợp dinh dưỡng
                        theo ngày và cân nặng <strong className="text-white">từ mốc bắt đầu đồng hành ({formatDateTimeVi(activeAssignment.activatedAt)}) trở đi</strong>.
                        CaloViet chỉ hỗ trợ dinh dưỡng &amp; thể hình phi y khoa.
                      </p>
                    </div>
                    {activeAssignment.dataSharingConsentGranted ? (
                      <Badge tone="success">Đang chia sẻ dữ liệu</Badge>
                    ) : (
                      <Badge tone="neutral">Chưa bật chia sẻ dữ liệu</Badge>
                    )}
                  </div>

                  {activeAssignment.dataSharingConsentGranted ? (
                    <div className="rounded-[12px] border border-[var(--color-cv-success-border)] bg-[var(--color-cv-success-bg)]/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1 text-[13px]">
                        <p className="font-medium text-[var(--color-cv-success-ink)]">
                          Huấn luyện viên đang được ủy quyền xem dữ liệu trong phạm vi đồng hành hiện tại.
                        </p>
                        <p className="text-[12px] text-[#D4D4D4] cv-tabular">
                          Cấp quyền lúc: {formatDateTimeVi(activeAssignment.consentRecordedAt)}
                          {activeAssignment.consentPolicyVersion
                            ? ` · Phiên bản chính sách: ${activeAssignment.consentPolicyVersion}`
                            : ''}
                        </p>
                      </div>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => {
                          setRevokeError(null);
                          setRevokeModalOpen(true);
                        }}
                        disabled={consentSubmitting}
                        className="shrink-0"
                      >
                        Thu hồi quyền chia sẻ
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div aria-describedby="coach-consent-scope-desc">
                        <CheckboxTile
                          checked={consentChecked}
                          onChange={(next) => {
                            if (!consentSubmitting) setConsentChecked(next);
                          }}
                        >
                          Tôi chủ động đồng ý chia sẻ dữ liệu sức khỏe (hồ sơ sức khỏe, nhật ký bữa ăn đã xác nhận,
                          tổng hợp ngày và cân nặng kể từ mốc bắt đầu đồng hành) với{' '}
                          <strong className="text-white">
                            {activeAssignment.coachDisplayName || activeAssignment.coachEmail || 'Huấn luyện viên hiện tại'}
                          </strong>
                          . Tôi hiểu rằng có thể thu hồi quyền này bất kỳ lúc nào.
                        </CheckboxTile>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-[12px] text-[#9E9E9E]">
                          Huấn luyện viên hiện không thể xem dữ liệu của bạn cho đến khi bạn tích chọn và bấm xác nhận.
                        </p>
                        <Button
                          variant="primary"
                          size="sm"
                          disabled={!consentChecked || consentSubmitting}
                          onClick={() => void handleGrantConsent()}
                        >
                          {consentSubmitting ? 'Đang cập nhật...' : 'Bật chia sẻ dữ liệu'}
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : pendingAssignments.length === 0 ? (
              <EmptyState
                title="Bạn đang sử dụng CaloViet ở Chế độ Độc lập"
                description="Bạn toàn quyền sử dụng đầy đủ các tính năng cá nhân mà không cần Huấn luyện viên. Khi có đề xuất phân công từ Quản trị viên, bạn luôn có quyền chấp nhận hoặc từ chối tại đây."
              />
            ) : (
              <p className="text-[13px] text-[#B0B0B0] leading-relaxed">
                Bạn hiện đang ở <strong className="text-white">Chế độ Độc lập</strong> và có{' '}
                <strong className="text-white cv-tabular">{pendingAssignments.length}</strong> đề xuất phân công
                đang chờ bạn xem xét bên dưới.
              </p>
            )}
          </BentoPanel>

          {/* HM-CR-004: Redeem Coach Referral Code for Existing Client (creates PROPOSED only) */}
          {!activeAssignment && (
            <BentoPanel variant="base" className="p-5 sm:p-6 space-y-3.5">
              <div className="space-y-1">
                <h3 className="text-[15px] font-semibold text-white">
                  Nhập mã giới thiệu từ Huấn luyện viên
                </h3>
                <p className="text-[13px] text-[#A3A3A3] leading-relaxed">
                  Nếu Huấn luyện viên gửi mã giới thiệu, nhập tại đây để tạo đề xuất kết nối. Bạn
                  vẫn tự quyết định chấp nhận phân công và bật quyền chia sẻ dữ liệu ở các bước riêng.
                </p>
              </div>

              {referralRedeemError && (
                <StateBanner
                  kind="error"
                  title="Không thể áp dụng mã giới thiệu"
                  message={referralRedeemError}
                />
              )}

              <div className="flex flex-col sm:flex-row sm:items-end gap-2.5">
                <div className="flex-1 min-w-0">
                  <FormField id="client-redeem-referral" label="Mã giới thiệu">
                    <TextInput
                      id="client-redeem-referral"
                      type="text"
                      autoComplete="off"
                      value={referralCodeInput}
                      onChange={(e) => {
                        setReferralCodeInput(e.target.value);
                        setReferralRedeemError(null);
                      }}
                      placeholder="Dán mã giới thiệu từ Huấn luyện viên..."
                      disabled={redeemingReferral}
                      className="font-mono"
                    />
                  </FormField>
                </div>
                <Button
                  variant="primary"
                  size="md"
                  disabled={!referralCodeInput.trim() || redeemingReferral}
                  onClick={() => void handleRedeemReferralCode()}
                  className="shrink-0"
                >
                  {redeemingReferral ? 'Đang áp dụng...' : 'Áp dụng mã giới thiệu'}
                </Button>
              </div>
            </BentoPanel>
          )}

          {/* Pending Assignment Proposals */}
          {pendingAssignments.length > 0 && (
            <BentoPanel variant="elevated" className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FCD34D]">
                    Đề xuất chờ bạn quyết định
                  </p>
                  <h3 className="mt-0.5 text-[17px] font-semibold text-white">
                    Đề xuất phân công Huấn luyện viên ({pendingAssignments.length})
                  </h3>
                </div>
                <Badge tone="warning">Chờ xác nhận</Badge>
              </div>

              <StateBanner
                kind="restricted"
                title="Chấp nhận phân công không tự động bật chia sẻ dữ liệu"
                message="Chấp nhận phân công không tự động bật chia sẻ dữ liệu sức khỏe. Bạn sẽ tự quyết định quyền chia sẻ ở bước riêng sau khi chấp nhận."
              />

              <div className="space-y-3">
                {pendingAssignments.map((proposal) => {
                  const isBusy = acceptingId === proposal.id;
                  return (
                    <div
                      key={proposal.id}
                      className="rounded-[14px] border border-[#2F2F2F] bg-[#0B0B0B]/95 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[15px] font-semibold text-white">
                            {proposal.coachDisplayName || `Huấn luyện viên #${proposal.coachId}`}
                          </span>
                          <Badge tone="warning">Chờ xác nhận</Badge>
                        </div>
                        {proposal.coachEmail && (
                          <p className="text-[13px] text-[#B0B0B0] truncate">{proposal.coachEmail}</p>
                        )}
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[#9E9E9E]">
                          {proposal.coachCategory && (
                            <span>Chuyên môn: {formatProfessionalCategory(proposal.coachCategory)}</span>
                          )}
                          <span className="cv-tabular">
                            Đề xuất lúc: {formatDateTimeVi(proposal.proposedAt)}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <Button
                          variant="primary"
                          size="sm"
                          disabled={acceptingId !== null || declineSubmitting}
                          onClick={() => void handleAcceptProposal(proposal)}
                        >
                          {isBusy ? 'Đang xác nhận...' : 'Chấp nhận phân công'}
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          disabled={acceptingId !== null || declineSubmitting}
                          onClick={() => openDeclineModal(proposal)}
                        >
                          Từ chối
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </BentoPanel>
          )}

          {/* Compact History: Historical Assignments & Consent Audit Trail */}
          {(historicalAssignments.length > 0 || consentHistory.length > 0) && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {historicalAssignments.length > 0 && (
                <BentoPanel variant="base" className="p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[15px] font-semibold text-white">Lịch sử phân công</h3>
                    <Badge tone="neutral">{historicalAssignments.length}</Badge>
                  </div>
                  <ul className="divide-y divide-[#242424] text-[13px]">
                    {historicalAssignments.map((item) => (
                      <li key={item.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-medium text-white truncate">
                            {item.coachDisplayName || item.coachEmail || `HLV #${item.coachId}`}
                          </span>
                          <Badge tone={statusBadgeTone(item.status)}>
                            {formatAssignmentStatusLabel(item.status)}
                          </Badge>
                        </div>
                        <p className="text-[12px] text-[#9E9E9E] cv-tabular">
                          Đề xuất: {formatDateTimeVi(item.proposedAt)}
                          {item.endedAt ? ` · Đóng: ${formatDateTimeVi(item.endedAt)}` : ''}
                        </p>
                        {item.endReason && (
                          <p className="text-[12px] text-[#B0B0B0]">Ghi chú: {item.endReason}</p>
                        )}
                      </li>
                    ))}
                  </ul>
                </BentoPanel>
              )}

              {consentHistory.length > 0 && (
                <BentoPanel variant="base" className="p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[15px] font-semibold text-white">Lịch sử đồng ý dữ liệu</h3>
                    <Badge tone="neutral">{consentHistory.length}</Badge>
                  </div>
                  <ul className="divide-y divide-[#242424] text-[13px]">
                    {consentHistory.map((rec) => (
                      <li key={rec.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-medium text-white">
                            {formatConsentPurposeLabel(rec.purpose)}
                          </span>
                          <Badge tone={rec.granted && !rec.revokedAt ? 'success' : 'neutral'}>
                            {rec.granted && !rec.revokedAt ? 'Đang hiệu lực' : 'Đã thu hồi / Tắt'}
                          </Badge>
                        </div>
                        <p className="text-[12px] text-[#9E9E9E] cv-tabular">
                          Ghi nhận: {formatDateTimeVi(rec.recordedAt)}
                          {rec.revokedAt ? ` · Thu hồi: ${formatDateTimeVi(rec.revokedAt)}` : ''}
                        </p>
                      </li>
                    ))}
                  </ul>
                </BentoPanel>
              )}
            </div>
          )}
        </>
      )}

      {/* Decline Proposal Confirmation Modal */}
      <ModalDialog
        open={Boolean(declineTarget)}
        title="Xác nhận từ chối đề xuất phân công"
        onClose={() => {
          if (!declineSubmitting) setDeclineTarget(null);
        }}
      >
        {declineTarget && (
          <div className="space-y-4">
            {declineError && (
              <StateBanner kind="error" title="Không thể từ chối đề xuất" message={declineError} />
            )}

            <p className="text-[13px] text-[#D4D4D4] leading-relaxed">
              Bạn đang từ chối đề xuất đồng hành cùng{' '}
              <strong className="text-white">
                {declineTarget.coachDisplayName || declineTarget.coachEmail || `Huấn luyện viên #${declineTarget.coachId}`}
              </strong>
              . Bạn vẫn giữ nguyên toàn quyền sử dụng ứng dụng ở Chế độ Độc lập.
            </p>

            <FormField
              id="client-decline-reason"
              label="Lý do từ chối (tùy chọn, tối đa 120 ký tự)"
            >
              <TextInput
                id="client-decline-reason"
                type="text"
                maxLength={120}
                value={declineReason}
                onChange={(e) => setDeclineReason(e.target.value)}
                placeholder="Ví dụ: Hiện tại tôi muốn tự theo dõi độc lập..."
                disabled={declineSubmitting}
              />
            </FormField>

            <div className="flex justify-end gap-2 pt-2">
              <Button
                variant="secondary"
                size="md"
                disabled={declineSubmitting}
                onClick={() => setDeclineTarget(null)}
              >
                Quay lại
              </Button>
              <Button
                variant="danger"
                size="md"
                disabled={declineSubmitting}
                onClick={() => void handleConfirmDecline()}
              >
                {declineSubmitting ? 'Đang xử lý...' : 'Xác nhận từ chối'}
              </Button>
            </div>
          </div>
        )}
      </ModalDialog>

      {/* Revoke Consent Confirmation Modal */}
      <ModalDialog
        open={revokeModalOpen}
        title="Xác nhận thu hồi quyền chia sẻ dữ liệu"
        onClose={() => {
          if (!consentSubmitting) setRevokeModalOpen(false);
        }}
      >
        <div className="space-y-4">
          {revokeError && (
            <StateBanner kind="error" title="Không thể thu hồi quyền chia sẻ" message={revokeError} />
          )}

          <StateBanner
            kind="restricted"
            title="Quyền truy cập của Huấn luyện viên sẽ dừng ngay lập tức"
            message="Sau khi thu hồi, Huấn luyện viên sẽ không còn nhìn thấy bạn trong danh sách học viên được ủy quyền và không thể truy cập dữ liệu sức khỏe của bạn. Quan hệ đồng hành vẫn giữ nguyên cho đến khi bạn chọn kết thúc."
          />

          <div className="flex justify-end gap-2 pt-2">
            <Button
              variant="secondary"
              size="md"
              disabled={consentSubmitting}
              onClick={() => setRevokeModalOpen(false)}
            >
              Giữ nguyên
            </Button>
            <Button
              variant="danger"
              size="md"
              disabled={consentSubmitting}
              onClick={() => void handleConfirmRevokeConsent()}
            >
              {consentSubmitting ? 'Đang thu hồi...' : 'Xác nhận thu hồi quyền chia sẻ'}
            </Button>
          </div>
        </div>
      </ModalDialog>

      {/* End Active Assignment Confirmation Modal */}
      <ModalDialog
        open={Boolean(endTarget)}
        title="Xác nhận kết thúc đồng hành"
        onClose={() => {
          if (!endSubmitting) setEndTarget(null);
        }}
      >
        {endTarget && (
          <div className="space-y-4">
            {endError && (
              <StateBanner kind="error" title="Không thể kết thúc đồng hành" message={endError} />
            )}

            <StateBanner
              kind="restricted"
              title="Thu hồi quyền truy cập & quay về Chế độ Độc lập"
              message="Khi kết thúc đồng hành, quyền chia sẻ dữ liệu gắn với phân công này sẽ tự động bị thu hồi ngay lập tức và Huấn luyện viên sẽ không còn quyền truy cập dữ liệu của bạn."
            />

            <FormField
              id="client-end-assignment-reason"
              label="Lý do kết thúc (tùy chọn, tối đa 120 ký tự)"
            >
              <TextInput
                id="client-end-assignment-reason"
                type="text"
                maxLength={120}
                value={endReason}
                onChange={(e) => setEndReason(e.target.value)}
                placeholder="Ví dụ: Chuyển sang tự theo dõi độc lập..."
                disabled={endSubmitting}
              />
            </FormField>

            <div className="flex justify-end gap-2 pt-2">
              <Button
                variant="secondary"
                size="md"
                disabled={endSubmitting}
                onClick={() => setEndTarget(null)}
              >
                Quay lại
              </Button>
              <Button
                variant="danger"
                size="md"
                disabled={endSubmitting}
                onClick={() => void handleConfirmEndAssignment()}
              >
                {endSubmitting ? 'Đang xử lý...' : 'Xác nhận kết thúc đồng hành'}
              </Button>
            </div>
          </div>
        )}
      </ModalDialog>
    </section>
  );
}
