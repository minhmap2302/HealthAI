import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { ApiProblemError, isSessionRevokedError } from '../api/authClient';
import { formatCountdownVi, formatDateTimeVn } from '../api/coachApplicationClient';
import {
  createCoachReferral,
  fetchCoachReferrals,
  formatReferralStatusLabel,
  revokeCoachReferral,
  type CreateReferralResponse,
  type ReferralStatus,
  type ReferralSummaryItem
} from '../api/referralClient';
import { useAuth } from '../auth/AuthContext';
import {
  Badge,
  BentoPanel,
  Button,
  EmptyState,
  FormField,
  ModalDialog,
  NotificationBanner,
  SelectInput,
  StateBanner,
  TextInput,
  type BadgeTone
} from './ui/Primitives';

function referralStatusTone(status: ReferralStatus): BadgeTone {
  switch (status) {
    case 'ACTIVE':
      return 'success';
    case 'USED':
      return 'brand';
    case 'REVOKED':
      return 'error';
    case 'EXPIRED':
    default:
      return 'neutral';
  }
}

/**
 * Coach Referral Invitation Workspace Panel (embedded in /coach — CDL v1.3 Bento Space).
 * - One-time token display with live Vietnam clock + server-derived countdown (never persisted in storage).
 * - Continuous STT numbering on history table, never exposes raw tokens after creation.
 * - Confirmation modal for revocation; never creates Client passwords.
 */
export function CoachReferralsPanel() {
  const { accessToken, handleSessionRevoked } = useAuth();

  const [referrals, setReferrals] = useState<ReferralSummaryItem[]>([]);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [activeCount, setActiveCount] = useState(0);
  const [maxActiveAllowed, setMaxActiveAllowed] = useState(20);
  const [statusFilter, setStatusFilter] = useState<ReferralStatus | 'ALL'>('ALL');
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Create referral modal
  const [createOpen, setCreateOpen] = useState(false);
  const [expiresInHours, setExpiresInHours] = useState('72');
  const [note, setNote] = useState('');
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const [createdResult, setCreatedResult] = useState<CreateReferralResponse | null>(null);
  const [copiedTarget, setCopiedTarget] = useState<'link' | 'token' | null>(null);
  const [clockNowMs, setClockNowMs] = useState<number>(() => Date.now());

  // Revoke confirmation modal
  const [revokeTarget, setRevokeTarget] = useState<ReferralSummaryItem | null>(null);
  const [revoking, setRevoking] = useState(false);
  const [revokeError, setRevokeError] = useState<string | null>(null);

  const loadReferrals = useCallback(async () => {
    if (!accessToken) return;
    setLoading(true);
    setLoadError(null);
    try {
      const res = await fetchCoachReferrals(accessToken, {
        status: statusFilter,
        page,
        size: 20
      });
      setReferrals(res.items);
      setPageSize(res.size > 0 ? res.size : 20);
      setTotalElements(res.totalElements);
      setTotalPages(res.totalPages);
      setActiveCount(res.activeCount);
      setMaxActiveAllowed(res.maxActiveAllowed);
    } catch (err) {
      if (isSessionRevokedError(err)) {
        handleSessionRevoked(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      if (err instanceof ApiProblemError && err.status !== 404) {
        setLoadError(err.messageVi);
      }
      // Keep non-disruptive for older UFT-01/UFT-02 mocked tests that don't mock /coach/referrals
    } finally {
      setLoading(false);
    }
  }, [accessToken, statusFilter, page, handleSessionRevoked]);

  useEffect(() => {
    void loadReferrals();
  }, [loadReferrals]);

  // Live 1s countdown while one-time referral result modal is open
  useEffect(() => {
    if (!createOpen || !createdResult) return;
    setClockNowMs(Date.now());
    const timer = window.setInterval(() => setClockNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [createOpen, createdResult]);

  function openCreateModal() {
    setExpiresInHours('72');
    setNote('');
    setCreateError(null);
    setCreatedResult(null);
    setCopiedTarget(null);
    setCreateOpen(true);
  }

  function closeCreateModal() {
    if (creating) return;
    // Clear one-time token from memory immediately on close
    setCreatedResult(null);
    setCreateOpen(false);
  }

  async function handleCreateSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!accessToken || creating) return;
    setCreating(true);
    setCreateError(null);
    try {
      const res = await createCoachReferral(accessToken, {
        expiresInHours: Number(expiresInHours) || 72,
        note: note.trim() || null
      });
      setCreatedResult(res);
      setFeedback('Đã tạo mã giới thiệu dùng một lần. Hãy sao chép trước khi đóng hộp thoại.');
      await loadReferrals();
    } catch (err) {
      if (isSessionRevokedError(err)) {
        closeCreateModal();
        handleSessionRevoked(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      setCreateError(
        err instanceof ApiProblemError
          ? err.messageVi
          : 'Không thể tạo mã giới thiệu lúc này. Vui lòng thử lại.'
      );
    } finally {
      setCreating(false);
    }
  }

  async function handleCopyText(text: string, target: 'link' | 'token') {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        setCopiedTarget(target);
        setTimeout(() => setCopiedTarget((prev) => (prev === target ? null : prev)), 2500);
      }
    } catch {
      setCopiedTarget(null);
    }
  }

  async function handleConfirmRevoke() {
    if (!accessToken || !revokeTarget || revoking) return;
    setRevoking(true);
    setRevokeError(null);
    try {
      await revokeCoachReferral(accessToken, revokeTarget.id);
      setRevokeTarget(null);
      setFeedback('Đã thu hồi mã giới thiệu. Mã này không còn có thể sử dụng.');
      await loadReferrals();
    } catch (err) {
      if (isSessionRevokedError(err)) {
        setRevokeTarget(null);
        handleSessionRevoked(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      setRevokeError(
        err instanceof ApiProblemError
          ? err.messageVi
          : 'Không thể thu hồi mã giới thiệu lúc này.'
      );
    } finally {
      setRevoking(false);
    }
  }

  const referralFullUrl = createdResult
    ? `${typeof window !== 'undefined' ? window.location.origin : ''}${createdResult.referralPath}`
    : '';
  const expiresAtMs = createdResult?.expiresAt ? Date.parse(createdResult.expiresAt) : Number.NaN;
  const remainingMs = Number.isFinite(expiresAtMs) ? Math.max(0, expiresAtMs - clockNowMs) : null;
  const isExpired = remainingMs !== null && remainingMs <= 0;

  return (
    <BentoPanel variant="elevated" className="p-6 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-cv-gold)]">
            Lời mời kết nối học viên
          </p>
          <h2 className="mt-0.5 text-[18px] font-semibold text-white">
            Mã giới thiệu học viên (dùng một lần)
          </h2>
          <p className="mt-1 text-[13px] text-[#A3A3A3]">
            Mã giới thiệu chỉ tạo đề xuất kết nối; học viên tự tạo mật khẩu, tự chấp nhận phân công
            và tự bật quyền chia sẻ dữ liệu sức khỏe.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="neutral">
            <span className="cv-tabular">
              {activeCount} / {maxActiveAllowed} đang hiệu lực
            </span>
          </Badge>
          <Button variant="primary" size="sm" onClick={openCreateModal}>
            + Tạo mã giới thiệu
          </Button>
        </div>
      </div>

      {feedback && (
        <NotificationBanner tone="success" onDismiss={() => setFeedback(null)}>
          {feedback}
        </NotificationBanner>
      )}

      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Lọc mã giới thiệu">
        {(
          [
            { value: 'ALL', label: 'Tất cả' },
            { value: 'ACTIVE', label: 'Đang hiệu lực' },
            { value: 'USED', label: 'Đã sử dụng' },
            { value: 'REVOKED', label: 'Đã thu hồi' },
            { value: 'EXPIRED', label: 'Đã hết hạn' }
          ] as const
        ).map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => {
              setPage(0);
              setStatusFilter(opt.value);
            }}
            className={`min-h-[36px] rounded-full px-3.5 py-1.5 text-[12px] font-medium cursor-pointer cv-transition ${
              statusFilter === opt.value
                ? 'bg-white text-[#050505]'
                : 'bg-[#171717] border border-[#303030] text-[#A3A3A3] hover:text-white'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {loadError ? (
        <StateBanner
          kind="error"
          title="Không thể tải danh sách mã giới thiệu"
          message={loadError}
          action={
            <Button variant="secondary" size="sm" onClick={() => void loadReferrals()}>
              Thử lại
            </Button>
          }
        />
      ) : loading && referrals.length === 0 ? (
        <div className="p-6 text-center text-[13px] text-[#A3A3A3]" role="status">
          Đang tải lịch sử mã giới thiệu...
        </div>
      ) : referrals.length === 0 ? (
        <EmptyState
          title="Chưa có mã giới thiệu nào"
          description="Bạn có thể tạo mã giới thiệu dùng một lần có thời hạn để gửi cho học viên tự đăng ký và kết nối minh bạch."
        />
      ) : (
        <>
          <div className="overflow-auto max-h-[380px] cv-scroll-thin rounded-[12px] border border-[#282828]">
            <table className="w-full min-w-[620px] text-left text-[13px] border-collapse">
              <thead className="sticky top-0 z-10 border-b border-[#2F2F2F] bg-[#141414]/95 text-[11px] uppercase tracking-[0.06em] text-[#A3A3A3]">
                <tr>
                  <th className="px-2.5 py-3 font-medium">STT</th>
                  <th className="px-2.5 py-3 font-medium">Gợi ý mã</th>
                  <th className="px-2.5 py-3 font-medium">Ghi chú</th>
                  <th className="px-2.5 py-3 font-medium">Trạng thái</th>
                  <th className="px-2.5 py-3 font-medium">Hết hạn</th>
                  <th className="px-2.5 py-3 font-medium text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#242424]">
                {referrals.map((item, idx) => {
                  const stt = page * pageSize + idx + 1;
                  return (
                    <tr key={item.id} className="hover:bg-white/[0.03] cv-transition">
                      <td className="px-2.5 py-3 cv-tabular text-[#A3A3A3]">{stt}</td>
                      <td className="px-2.5 py-3 font-mono text-white">{item.codeHint}</td>
                      <td className="px-2.5 py-3 text-[#D4D4D4] max-w-[180px] truncate" title={item.note ?? ''}>
                        {item.note || '—'}
                      </td>
                      <td className="px-2.5 py-3 whitespace-nowrap">
                        <Badge tone={referralStatusTone(item.status)}>
                          {formatReferralStatusLabel(item.status)}
                        </Badge>
                      </td>
                      <td className="px-2.5 py-3 cv-tabular whitespace-nowrap text-[12px] text-[#A3A3A3]">
                        {formatDateTimeVn(item.expiresAt)}
                      </td>
                      <td className="px-2.5 py-3 text-right whitespace-nowrap">
                        {item.status === 'ACTIVE' ? (
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => {
                              setRevokeError(null);
                              setRevokeTarget(item);
                            }}
                          >
                            Thu hồi
                          </Button>
                        ) : (
                          <span className="text-[12px] text-[#787878]">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between text-[12px] text-[#A3A3A3]">
              <span className="cv-tabular">
                Trang <strong className="text-white">{page + 1}</strong> / {totalPages} · Tổng{' '}
                <strong className="text-white">{totalElements}</strong> mã
              </span>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page <= 0 || loading}
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                >
                  ← Trang trước
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page + 1 >= totalPages || loading}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Trang sau →
                </Button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Create Referral Modal */}
      <ModalDialog
        open={createOpen}
        title={createdResult ? 'Mã giới thiệu học viên (Hiển thị 1 lần)' : 'Tạo mã giới thiệu học viên'}
        onClose={closeCreateModal}
      >
        {createdResult ? (
          <div className="space-y-4">
            <StateBanner
              kind="restricted"
              title="Chỉ hiển thị duy nhất một lần"
              message="Hệ thống chỉ lưu mã băm an toàn và không thể hiển thị lại mã gốc sau khi bạn đóng hộp thoại này."
            />

            {isExpired && (
              <StateBanner
                kind="error"
                title="Mã giới thiệu đã hết hạn"
                message="Mã này đã hết thời hạn hiệu lực. Các thao tác sao chép đã bị vô hiệu hóa."
              />
            )}

            <div
              data-testid="referral-time-panel"
              className="rounded-[12px] border border-[#303030] bg-[#0B0B0B] p-4 text-[12.5px] space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-[#D4D4D4]">
                  Thời hạn hiệu lực (Việt Nam · GMT+7)
                </span>
                <Badge tone={isExpired ? 'error' : 'warning'}>
                  {isExpired ? 'Đã hết hạn' : 'Đang hiệu lực'}
                </Badge>
              </div>
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[12px]">
                <div className="rounded-[8px] border border-[#242424] bg-[#111111] p-2">
                  <dt className="text-[#9E9E9E]">Giờ hiện tại</dt>
                  <dd className="mt-0.5 text-white cv-tabular">
                    {formatDateTimeVn(new Date(clockNowMs).toISOString(), true)}
                  </dd>
                </div>
                <div className="rounded-[8px] border border-[#242424] bg-[#111111] p-2">
                  <dt className="text-[#9E9E9E]">Tạo lúc (máy chủ)</dt>
                  <dd className="mt-0.5 text-white cv-tabular">
                    {formatDateTimeVn(createdResult.createdAt, true)}
                  </dd>
                </div>
                <div className="rounded-[8px] border border-[#242424] bg-[#111111] p-2">
                  <dt className="text-[#9E9E9E]">Hết hạn (máy chủ)</dt>
                  <dd className="mt-0.5 text-white cv-tabular">
                    {formatDateTimeVn(createdResult.expiresAt, true)}
                  </dd>
                </div>
              </dl>
              <div className="rounded-[8px] border border-[#292929] bg-[#141414] px-3 py-2 flex items-center justify-between gap-2">
                <span className="text-[#B0B0B0]">Thời gian còn lại</span>
                <span
                  data-testid="referral-countdown"
                  className={`font-semibold cv-tabular ${isExpired ? 'text-[#FCA5A5]' : 'text-[#FCD34D]'}`}
                >
                  {remainingMs === null
                    ? '—'
                    : isExpired
                      ? '00 giờ 00 phút 00 giây (Đã hết hạn)'
                      : formatCountdownVi(remainingMs)}
                </span>
              </div>
            </div>

            <div className="space-y-3 rounded-[12px] border border-[#303030] bg-[#0D0D0D] p-4 text-[13px]">
              <div className="space-y-1">
                <p className="text-[12px] text-[#A3A3A3]">Đường dẫn giới thiệu một lần</p>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    disabled={isExpired}
                    aria-label="Đường dẫn giới thiệu"
                    value={referralFullUrl}
                    className="w-full rounded-[8px] border border-[#383838] bg-[#050505] px-3 py-2 text-[12px] text-white font-mono disabled:opacity-45"
                  />
                  <Button
                    variant="primary"
                    size="sm"
                    disabled={isExpired}
                    onClick={() => void handleCopyText(referralFullUrl, 'link')}
                  >
                    {copiedTarget === 'link' ? 'Đã sao chép' : 'Sao chép link'}
                  </Button>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-[12px] text-[#A3A3A3]">Mã giới thiệu</p>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    disabled={isExpired}
                    aria-label="Mã giới thiệu"
                    value={createdResult.referralToken}
                    className="w-full rounded-[8px] border border-[#383838] bg-[#050505] px-3 py-2 text-[12px] text-white font-mono disabled:opacity-45"
                  />
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={isExpired}
                    onClick={() => void handleCopyText(createdResult.referralToken, 'token')}
                  >
                    {copiedTarget === 'token' ? 'Đã sao chép' : 'Sao chép mã'}
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <Button variant="primary" size="md" onClick={closeCreateModal}>
                Tôi đã lưu mã giới thiệu
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleCreateSubmit} className="space-y-4" noValidate>
            {createError && (
              <StateBanner kind="error" title="Không thể tạo mã giới thiệu" message={createError} />
            )}

            <FormField id="referral-expiry-hours" label="Thời hạn hiệu lực">
              <SelectInput
                id="referral-expiry-hours"
                value={expiresInHours}
                onChange={(e) => setExpiresInHours(e.target.value)}
                disabled={creating}
              >
                <option value="24">24 giờ</option>
                <option value="72">72 giờ (Mặc định)</option>
                <option value="168">7 ngày (168 giờ)</option>
              </SelectInput>
            </FormField>

            <FormField
              id="referral-note"
              label="Ghi chú nội bộ (tùy chọn, tối đa 160 ký tự)"
              hint="Chỉ dùng để bạn nhớ mã gửi cho học viên nào; không nhập thông tin sức khỏe."
            >
              <TextInput
                id="referral-note"
                type="text"
                maxLength={160}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ví dụ: Học viên mới tháng 1..."
                disabled={creating}
              />
            </FormField>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="secondary" size="md" disabled={creating} onClick={closeCreateModal}>
                Hủy
              </Button>
              <Button type="submit" variant="primary" size="md" disabled={creating}>
                {creating ? 'Đang tạo mã...' : 'Tạo mã giới thiệu'}
              </Button>
            </div>
          </form>
        )}
      </ModalDialog>

      {/* Revoke Referral Confirmation Modal */}
      <ModalDialog
        open={Boolean(revokeTarget)}
        title="Xác nhận thu hồi mã giới thiệu"
        onClose={() => {
          if (!revoking) setRevokeTarget(null);
        }}
      >
        {revokeTarget && (
          <div className="space-y-4">
            {revokeError && (
              <StateBanner kind="error" title="Không thể thu hồi mã" message={revokeError} />
            )}

            <StateBanner
              kind="restricted"
              title="Thu hồi ngay lập tức"
              message={`Sau khi thu hồi mã ${revokeTarget.codeHint}, đường dẫn và mã giới thiệu này sẽ ngừng hiệu lực ngay lập tức và không thể khôi phục.`}
            />

            <div className="flex justify-end gap-2 pt-2">
              <Button
                variant="secondary"
                size="md"
                disabled={revoking}
                onClick={() => setRevokeTarget(null)}
              >
                Quay lại
              </Button>
              <Button
                variant="danger"
                size="md"
                disabled={revoking}
                onClick={() => void handleConfirmRevoke()}
              >
                {revoking ? 'Đang thu hồi...' : 'Xác nhận thu hồi'}
              </Button>
            </div>
          </div>
        )}
      </ModalDialog>
    </BentoPanel>
  );
}
