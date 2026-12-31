import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  formatProfessionalCategory,
  PROFESSIONAL_CATEGORY_OPTIONS,
  type ProfessionalCategory
} from '../api/adminClient';
import { ApiProblemError, isSessionRevokedError } from '../api/authClient';
import {
  fetchMyCoachApplicationStatus,
  formatCoachApplicationStatusLabel,
  formatCountdownVi,
  formatDateTimeVn,
  submitUpgradeCoachApplication,
  type ApplicantStatusResponse
} from '../api/coachApplicationClient';
import { useOptionalAuth } from '../auth/AuthContext';
import {
  Badge,
  BentoPanel,
  Button,
  CheckboxTile,
  FormField,
  ModalDialog,
  NotificationBanner,
  SelectInput,
  StateBanner,
  TextAreaInput
} from './ui/Primitives';

/**
 * Client Coach Application Status & Upgrade Section (embedded in /profile & /dashboard).
 * - Displays PENDING_REVIEW, REJECTED (+ reason + live 24h cooldown countdown), APPROVED (+ safe re-auth CTA).
 * - Never grants Coach UI access from local state; handles 401 stale-JWT safely via handleSessionRevoked.
 */
export function ClientApplicationStatusCard({ compact = false }: { compact?: boolean }) {
  const auth = useOptionalAuth();
  const accessToken = auth?.accessToken ?? null;
  const handleSessionRevoked = auth?.handleSessionRevoked;
  const logout = auth?.logout;

  const [statusData, setStatusData] = useState<ApplicantStatusResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const requestSeqRef = useRef(0);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [feedback, setFeedback] = useState<string | null>(null);

  // Upgrade / Resubmit Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [category, setCategory] = useState<ProfessionalCategory>('PERSONAL_TRAINER');
  const [qualifications, setQualifications] = useState('');
  const [bio, setBio] = useState('');
  const [nonMedicalAck, setNonMedicalAck] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  const loadStatus = useCallback(async () => {
    if (!accessToken || auth?.role !== 'CLIENT') return;
    const seq = ++requestSeqRef.current;
    setLoading(true);
    try {
      const res = await fetchMyCoachApplicationStatus(accessToken);
      if (requestSeqRef.current !== seq) return;
      setStatusData(res);
    } catch (err) {
      if (requestSeqRef.current !== seq) return;
      if (isSessionRevokedError(err)) {
        handleSessionRevoked?.(
          err instanceof ApiProblemError && err.messageVi
            ? err.messageVi
            : 'Vai trò tài khoản đã được cập nhật hoặc phiên đăng nhập không còn hiệu lực. Vui lòng đăng nhập lại.'
        );
        return;
      }
      // Keep non-blocking on older mocks or transient network errors
    } finally {
      if (requestSeqRef.current === seq) {
        setLoading(false);
      }
    }
  }, [accessToken, auth?.role, handleSessionRevoked]);

  useEffect(() => {
    if (!accessToken || auth?.role !== 'CLIENT') {
      requestSeqRef.current += 1;
      setStatusData(null);
      setLoading(false);
      return;
    }
    if (compact) {
      const timer = window.setTimeout(() => {
        void loadStatus();
      }, 20);
      return () => {
        requestSeqRef.current += 1;
        window.clearTimeout(timer);
      };
    }
    void loadStatus();
    return () => {
      requestSeqRef.current += 1;
    };
  }, [accessToken, auth?.role, compact, loadStatus]);

  const nextEligibleMs = statusData?.nextEligibleAt ? Date.parse(statusData.nextEligibleAt) : Number.NaN;
  const cooldownRemainingMs = Number.isFinite(nextEligibleMs) ? Math.max(0, nextEligibleMs - nowMs) : 0;
  const isCooldownActive = cooldownRemainingMs > 0;

  useEffect(() => {
    if (!isCooldownActive) return;
    setNowMs(Date.now());
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [isCooldownActive]);

  function openApplyModal() {
    setCategory('PERSONAL_TRAINER');
    setQualifications('');
    setBio('');
    setNonMedicalAck(false);
    setModalError(null);
    setModalOpen(true);
  }

  async function handleSubmitUpgrade(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!accessToken || submitting) return;
    setModalError(null);

    if (qualifications.trim().length < 10) {
      setModalError('Vui lòng mô tả kinh nghiệm & chứng chỉ chuyên môn ít nhất 10 ký tự.');
      return;
    }
    if (!nonMedicalAck) {
      setModalError('Bạn cần xác nhận phạm vi tư vấn dinh dưỡng/thể hình phi y khoa.');
      return;
    }

    setSubmitting(true);
    try {
      await submitUpgradeCoachApplication(accessToken, {
        professionalCategory: category,
        qualificationsSummary: qualifications.trim(),
        bio: bio.trim() || null,
        nonMedicalScopeAcknowledged: nonMedicalAck
      });
      setModalOpen(false);
      setFeedback(
        'Đã gửi đơn đăng ký làm Huấn luyện viên. Tài khoản của bạn tiếp tục hoạt động ở chế độ Khách hàng trong khi chờ Quản trị viên xét duyệt.'
      );
      await loadStatus();
    } catch (err) {
      if (isSessionRevokedError(err)) {
        setModalOpen(false);
        handleSessionRevoked?.(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      setModalError(
        err instanceof ApiProblemError
          ? err.messageVi
          : 'Không thể gửi đơn đăng ký lúc này. Vui lòng thử lại.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (!accessToken || auth?.role !== 'CLIENT' || !statusData) {
    return null;
  }

  const latest = statusData.latestApplication ?? null;

  // In compact mode (/dashboard), only show if user actually has an application
  if (compact && !statusData.hasApplication) {
    return null;
  }

  return (
    <BentoPanel variant="elevated" className="p-5 sm:p-6 space-y-4">
      {feedback && (
        <NotificationBanner tone="success" onDismiss={() => setFeedback(null)}>
          {feedback}
        </NotificationBanner>
      )}

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-cv-gold)]">
            Hồ sơ đăng ký Huấn luyện viên
          </p>
          <h2 className="text-[17px] font-semibold text-white">
            Trạng thái xét duyệt Huấn luyện viên
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {latest ? (
            <Badge
              tone={
                latest.status === 'APPROVED'
                  ? 'success'
                  : latest.status === 'REJECTED'
                    ? 'error'
                    : 'warning'
              }
            >
              {formatCoachApplicationStatusLabel(latest.status)}
            </Badge>
          ) : (
            <Badge tone="neutral">Chưa nộp đơn</Badge>
          )}
          <Button variant="secondary" size="sm" onClick={() => void loadStatus()} disabled={loading}>
            Làm mới
          </Button>
        </div>
      </div>

      {!latest ? (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-[14px] border border-[#2C2C2C] bg-[#0B0B0B]/90 p-4">
          <p className="text-[13px] text-[#B0B0B0] leading-relaxed">
            Bạn có chuyên môn huấn luyện thể hình hoặc dinh dưỡng phi y khoa? Bạn có thể nộp đơn nâng
            quyền Huấn luyện viên — toàn bộ dữ liệu cá nhân hiện tại sẽ được bảo toàn.
          </p>
          <Button variant="secondary" size="sm" onClick={openApplyModal} className="shrink-0">
            Đăng ký làm Huấn luyện viên
          </Button>
        </div>
      ) : latest.status === 'PENDING_REVIEW' ? (
        <div className="rounded-[14px] border border-[var(--color-cv-warn-border)] bg-[var(--color-cv-warn-bg)]/45 p-4 space-y-2 text-[13px]">
          <p className="font-semibold text-[var(--color-cv-warn-ink)]">
            Đơn đăng ký đang chờ Quản trị viên xét duyệt
          </p>
          <p className="text-[#D4D4D4] leading-relaxed">
            Chuyên môn: <strong className="text-white">{formatProfessionalCategory(latest.professionalCategory)}</strong> ·
            Nộp lúc: <span className="cv-tabular text-white">{formatDateTimeVn(latest.submittedAt)}</span>.
            Trong thời gian chờ duyệt, bạn tiếp tục sử dụng ứng dụng với vai trò Khách hàng.
          </p>
        </div>
      ) : latest.status === 'APPROVED' ? (
        <StateBanner
          kind="restricted"
          title="Chúc mừng! Đơn Huấn luyện viên của bạn đã được phê duyệt"
          message="Để đảm bảo an toàn phân quyền, vui lòng đăng xuất và đăng nhập lại để kích hoạt Không gian Huấn luyện viên."
          action={
            <Button variant="primary" size="sm" onClick={() => void logout?.()}>
              Đăng nhập lại vào Không gian Coach
            </Button>
          }
        />
      ) : (
        <div className="rounded-[14px] border border-[var(--color-cv-error-border)] bg-[var(--color-cv-error-bg)]/45 p-4 space-y-3 text-[13px]">
          <div className="space-y-1">
            <p className="font-semibold text-[var(--color-cv-error-ink)]">
              Đơn đăng ký Huấn luyện viên chưa được phê duyệt
            </p>
            {latest.rejectionReason && (
              <p className="text-[#F3F4F6] leading-relaxed">
                Lý do từ Quản trị viên: <strong>{latest.rejectionReason}</strong>
              </p>
            )}
            <p className="text-[12px] text-[#D4D4D4] cv-tabular">
              Xét duyệt lúc: {formatDateTimeVn(latest.reviewedAt)}
            </p>
          </div>

          {isCooldownActive ? (
            <div className="rounded-[10px] border border-[#343434] bg-[#0C0C0C] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
              <span className="text-[#B0B0B0]">Thời gian chờ trước khi nộp lại (24 giờ):</span>
              <span data-testid="reapply-cooldown" className="font-semibold text-[#FCD34D] cv-tabular">
                {formatCountdownVi(cooldownRemainingMs)}
              </span>
            </div>
          ) : (
            <div className="flex justify-end">
              <Button
                variant="primary"
                size="sm"
                disabled={!statusData.canSubmitNewApplication}
                onClick={openApplyModal}
              >
                Nộp lại đơn Huấn luyện viên
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Existing Client Upgrade / Resubmit Modal */}
      <ModalDialog
        open={modalOpen}
        title="Đăng ký làm Huấn luyện viên"
        onClose={() => {
          if (!submitting) setModalOpen(false);
        }}
      >
        <form onSubmit={handleSubmitUpgrade} className="space-y-4" noValidate>
          {modalError && (
            <StateBanner kind="error" title="Không thể gửi đơn đăng ký" message={modalError} />
          )}

          <p className="text-[13px] text-[#B0B0B0] leading-relaxed">
            Đơn sẽ được gửi tới Quản trị viên để xét duyệt. Lưu ý: nếu bạn đang có phân công Huấn
            luyện viên ở trạng thái Đang đồng hành hoặc Chờ xác nhận, bạn cần hoàn tất/kết thúc
            trước khi Quản trị viên có thể phê duyệt nâng quyền.
          </p>

          <FormField id="upgrade-coach-category" label="Phân loại chuyên môn">
            <SelectInput
              id="upgrade-coach-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as ProfessionalCategory)}
              disabled={submitting}
            >
              {PROFESSIONAL_CATEGORY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </SelectInput>
          </FormField>

          <FormField
            id="upgrade-coach-qualifications"
            label="Kinh nghiệm & chứng chỉ chuyên môn (10–500 ký tự)"
          >
            <TextAreaInput
              id="upgrade-coach-qualifications"
              rows={3}
              maxLength={500}
              value={qualifications}
              onChange={(e) => setQualifications(e.target.value)}
              placeholder="Mô tả chứng chỉ và kinh nghiệm hướng dẫn dinh dưỡng/thể hình..."
              disabled={submitting}
            />
          </FormField>

          <FormField id="upgrade-coach-bio" label="Giới thiệu ngắn (tùy chọn)">
            <TextAreaInput
              id="upgrade-coach-bio"
              rows={2}
              maxLength={500}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Phong cách hướng dẫn học viên..."
              disabled={submitting}
            />
          </FormField>

          <CheckboxTile checked={nonMedicalAck} onChange={setNonMedicalAck}>
            Tôi cam kết vai trò Huấn luyện viên trên CaloViet là hỗ trợ dinh dưỡng/thể hình phi y
            khoa — không chẩn đoán bệnh, không kê đơn hay thay thế bác sĩ.
          </CheckboxTile>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              variant="secondary"
              size="md"
              disabled={submitting}
              onClick={() => setModalOpen(false)}
            >
              Hủy
            </Button>
            <Button type="submit" variant="primary" size="md" disabled={submitting}>
              {submitting ? 'Đang gửi...' : 'Gửi đơn xét duyệt'}
            </Button>
          </div>
        </form>
      </ModalDialog>
    </BentoPanel>
  );
}
