import { useCallback, useEffect, useMemo, useState } from 'react';
import { formatProfessionalCategory } from '../api/adminClient';
import { ApiProblemError, isSessionRevokedError } from '../api/authClient';
import {
  approveAdminCoachApplication,
  fetchAdminCoachApplicationDetail,
  fetchAdminCoachApplications,
  formatCoachApplicationStatusLabel,
  formatDateTimeVn,
  rejectAdminCoachApplication,
  type CoachApplicationResponse,
  type CoachApplicationStatus
} from '../api/coachApplicationClient';
import { useAuth } from '../auth/AuthContext';
import {
  AccountStatusBadge,
  Badge,
  BentoMetricCard,
  BentoPanel,
  BentoSectionHeader,
  Button,
  EmptyState,
  FormField,
  ModalDialog,
  NotificationBanner,
  StateBanner,
  TextAreaInput,
  type BadgeTone
} from '../components/ui/Primitives';

function applicationStatusTone(status: CoachApplicationStatus): BadgeTone {
  switch (status) {
    case 'APPROVED':
      return 'success';
    case 'PENDING_REVIEW':
      return 'warning';
    case 'REJECTED':
      return 'error';
    default:
      return 'neutral';
  }
}

/**
 * Admin Coach Application Review Queue (/admin/coach-applications — CDL v1.3 Bento Space).
 * - Continuous STT numbering across pagination & filter resets.
 * - Zero private health information exposed to Admin.
 * - Handles ACTIVE/PROPOSED assignment blocking (409) & concurrent review conflicts cleanly.
 */
export function AdminCoachApplicationsPage() {
  const { accessToken, handleSessionRevoked } = useAuth();

  const [applications, setApplications] = useState<CoachApplicationResponse[]>([]);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [statusFilter, setStatusFilter] = useState<CoachApplicationStatus | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  // Review Modal state
  const [selectedApp, setSelectedApp] = useState<CoachApplicationResponse | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [reviewNote, setReviewNote] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [reviewAction, setReviewAction] = useState<'approve' | 'reject' | null>(null);
  const [reviewError, setReviewError] = useState<string | null>(null);

  const loadApplications = useCallback(async () => {
    if (!accessToken) {
      setLoading(false);
      setLoadError('Phiên xác thực chưa sẵn sàng. Vui lòng đăng nhập lại.');
      return;
    }
    setLoading(true);
    setLoadError(null);
    try {
      const res = await fetchAdminCoachApplications(accessToken, {
        status: statusFilter,
        q: searchQuery,
        page,
        size: 20
      });
      setApplications(res.items);
      setPageSize(res.size > 0 ? res.size : 20);
      setTotalElements(res.totalElements);
      setTotalPages(res.totalPages);
    } catch (err) {
      if (isSessionRevokedError(err)) {
        handleSessionRevoked(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      setLoadError(
        err instanceof ApiProblemError
          ? err.messageVi
          : 'Không thể tải hàng đợi đơn đăng ký Huấn luyện viên lúc này.'
      );
    } finally {
      setLoading(false);
    }
  }, [accessToken, statusFilter, searchQuery, page, handleSessionRevoked]);

  useEffect(() => {
    void loadApplications();
  }, [loadApplications]);

  async function openReviewModal(item: CoachApplicationResponse) {
    setSelectedApp(item);
    setReviewNote('');
    setRejectionReason('');
    setReviewError(null);
    setReviewAction(null);
    if (!accessToken) return;
    setDetailLoading(true);
    try {
      const fresh = await fetchAdminCoachApplicationDetail(accessToken, item.id);
      setSelectedApp(fresh);
    } catch (err) {
      if (isSessionRevokedError(err)) {
        setSelectedApp(null);
        handleSessionRevoked(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      // Keep row snapshot visible if detail fetch fails transiently
    } finally {
      setDetailLoading(false);
    }
  }

  async function handleApprove() {
    if (!accessToken || !selectedApp || reviewAction !== null) return;
    setReviewAction('approve');
    setReviewError(null);
    try {
      const updated = await approveAdminCoachApplication(accessToken, selectedApp.id, {
        reviewNote: reviewNote.trim() || undefined
      });
      setSelectedApp(null);
      setActionFeedback(
        `Đã phê duyệt đơn của ${updated.applicantDisplayName || updated.applicantEmail}. Tài khoản đã được nâng quyền Huấn luyện viên và thu hồi phiên Khách hàng cũ.`
      );
      await loadApplications();
    } catch (err) {
      if (isSessionRevokedError(err)) {
        setSelectedApp(null);
        handleSessionRevoked(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      if (err instanceof ApiProblemError) {
        setReviewError(err.messageVi);
        if (err.status === 409) {
          void loadApplications();
        }
      } else {
        setReviewError('Không thể phê duyệt đơn lúc này. Vui lòng thử lại.');
      }
    } finally {
      setReviewAction(null);
    }
  }

  async function handleReject() {
    if (!accessToken || !selectedApp || reviewAction !== null) return;
    setReviewError(null);

    if (rejectionReason.trim().length < 5) {
      setReviewError('Vui lòng nhập lý do từ chối rõ ràng (tối thiểu 5 ký tự).');
      return;
    }

    setReviewAction('reject');
    try {
      const updated = await rejectAdminCoachApplication(accessToken, selectedApp.id, {
        rejectionReason: rejectionReason.trim()
      });
      setSelectedApp(null);
      setActionFeedback(
        `Đã từ chối đơn của ${updated.applicantDisplayName || updated.applicantEmail}. Ứng viên giữ nguyên vai trò Khách hàng và áp dụng thời gian chờ 24 giờ trước khi nộp lại.`
      );
      await loadApplications();
    } catch (err) {
      if (isSessionRevokedError(err)) {
        setSelectedApp(null);
        handleSessionRevoked(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      if (err instanceof ApiProblemError) {
        setReviewError(err.messageVi);
        if (err.status === 409) {
          void loadApplications();
        }
      } else {
        setReviewError('Không thể từ chối đơn lúc này. Vui lòng thử lại.');
      }
    } finally {
      setReviewAction(null);
    }
  }

  const kpis = useMemo(() => {
    const pendingOnPage = applications.filter((a) => a.status === 'PENDING_REVIEW').length;
    const approvedOnPage = applications.filter((a) => a.status === 'APPROVED').length;
    const rejectedOnPage = applications.filter((a) => a.status === 'REJECTED').length;
    return {
      queryTotal: totalElements || applications.length,
      pendingOnPage,
      approvedOnPage,
      rejectedOnPage
    };
  }, [applications, totalElements]);

  const pageScopeLabel = totalPages > 1 ? `Trang ${page + 1}` : 'Trang này';

  return (
    <div className="space-y-6">
      <BentoSectionHeader
        eyebrow="Không gian Điều phối Quản trị"
        title="Hàng đợi Duyệt Đơn Huấn luyện viên"
        description="Xét duyệt đơn đăng ký nâng quyền Huấn luyện viên. Hệ thống tự động chặn nâng quyền nếu ứng viên còn phân công Huấn luyện viên đang hoạt động hoặc chờ xác nhận."
        actions={
          <Button
            variant="secondary"
            size="sm"
            onClick={() => void loadApplications()}
            disabled={loading}
          >
            Tải lại
          </Button>
        }
      />

      {actionFeedback && (
        <NotificationBanner tone="success" onDismiss={() => setActionFeedback(null)}>
          {actionFeedback}
        </NotificationBanner>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <BentoMetricCard
          label="Đơn khớp bộ lọc"
          value={loading || loadError ? '—' : String(kpis.queryTotal)}
          meta="Chỉ gồm thông tin chuyên môn & tài khoản, 0 dữ liệu sức khỏe"
          scopeTag="Tổng truy vấn"
          orbital={false}
          accentTone="neutral"
        />
        <BentoMetricCard
          label="Đang chờ xét duyệt"
          value={loading || loadError ? '—' : String(kpis.pendingOnPage)}
          meta="Cần Quản trị viên kiểm tra và quyết định"
          scopeTag={pageScopeLabel}
          orbital={false}
          accentTone="warning"
        />
        <BentoMetricCard
          label="Đã phê duyệt"
          value={loading || loadError ? '—' : String(kpis.approvedOnPage)}
          meta="Đã nâng quyền Coach và thu hồi phiên Client cũ"
          scopeTag={pageScopeLabel}
          orbital={false}
          accentTone="success"
        />
        <BentoMetricCard
          label="Đã từ chối"
          value={loading || loadError ? '—' : String(kpis.rejectedOnPage)}
          meta="Ứng viên giữ vai trò Khách hàng + cooldown 24 giờ"
          scopeTag={pageScopeLabel}
          orbital={false}
          accentTone="error"
        />
      </div>

      <BentoPanel variant="elevated" className="overflow-hidden">
        <div className="px-4 sm:px-6 py-4 bg-[#111111]/95 border-b border-[#2B2B2B] flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <input
              type="search"
              aria-label="Tìm đơn đăng ký theo tên hoặc email"
              value={searchQuery}
              onChange={(e) => {
                setPage(0);
                setSearchQuery(e.target.value);
              }}
              placeholder="Tìm theo tên hiển thị hoặc email..."
              className="w-full sm:w-64 rounded-[10px] border border-[#383838] bg-[#060606] px-3.5 py-2 text-[13px] text-white placeholder:text-[#737373]"
            />

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Lọc theo trạng thái đơn">
              {(
                [
                  { value: 'ALL', label: 'Tất cả' },
                  { value: 'PENDING_REVIEW', label: 'Chờ xét duyệt' },
                  { value: 'APPROVED', label: 'Đã phê duyệt' },
                  { value: 'REJECTED', label: 'Đã từ chối' }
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
                      : 'bg-[#171717] border border-[#303030] text-[#A3A3A3] hover:text-white hover:border-[#454545]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loadError ? (
          <div className="p-5 sm:p-6">
            <StateBanner
              kind="error"
              title="Không thể tải danh sách đơn đăng ký"
              message={loadError}
              action={
                <Button variant="secondary" size="sm" onClick={() => void loadApplications()}>
                  Thử lại
                </Button>
              }
            />
          </div>
        ) : loading ? (
          <div className="p-10 text-center text-[13px] text-[#A3A3A3]" role="status">
            Đang tải hàng đợi đơn đăng ký Huấn luyện viên...
          </div>
        ) : applications.length === 0 ? (
          <div className="p-5 sm:p-6">
            <EmptyState
              title="Chưa có đơn đăng ký phù hợp"
              description="Chưa có đơn đăng ký Huấn luyện viên nào khớp bộ lọc hiện tại."
            />
          </div>
        ) : (
          <>
            <div className="overflow-auto max-h-[520px] cv-scroll-thin">
              <table className="w-full min-w-[700px] text-left text-[13px] border-collapse">
                <thead className="sticky top-0 z-10 border-b border-[#2F2F2F] bg-[#141414]/95 backdrop-blur-sm text-[11px] uppercase tracking-[0.06em] text-[#A3A3A3]">
                  <tr>
                    <th className="px-2.5 py-3 font-medium">STT</th>
                    <th className="px-2.5 py-3 font-medium">Ứng viên</th>
                    <th className="px-2.5 py-3 font-medium">Chuyên môn</th>
                    <th className="px-2.5 py-3 font-medium">Trạng thái</th>
                    <th className="px-2.5 py-3 font-medium">Thời điểm nộp</th>
                    <th className="px-2.5 py-3 font-medium text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#242424]">
                  {applications.map((item, idx) => {
                    const stt = page * pageSize + idx + 1;
                    return (
                      <tr key={item.id} className="hover:bg-white/[0.035] cv-transition">
                        <td className="px-2.5 py-3 cv-tabular whitespace-nowrap text-[#A3A3A3]">
                          {stt}
                        </td>
                        <td className="px-2.5 py-3">
                          <div className="font-medium text-white">
                            {item.applicantDisplayName || item.applicantEmail}
                          </div>
                          <div className="text-[12px] text-[#A3A3A3] max-w-[200px] truncate" title={item.applicantEmail}>
                            {item.applicantEmail}
                          </div>
                        </td>
                        <td className="px-2.5 py-3 whitespace-nowrap text-[#D4D4D4]">
                          {formatProfessionalCategory(item.professionalCategory)}
                        </td>
                        <td className="px-2.5 py-3 whitespace-nowrap">
                          <Badge tone={applicationStatusTone(item.status)}>
                            {formatCoachApplicationStatusLabel(item.status)}
                          </Badge>
                        </td>
                        <td className="px-2.5 py-3 cv-tabular whitespace-nowrap text-[12px] text-[#A3A3A3]">
                          {formatDateTimeVn(item.submittedAt)}
                        </td>
                        <td className="px-2.5 py-3 text-right whitespace-nowrap">
                          <Button
                            variant={item.status === 'PENDING_REVIEW' ? 'primary' : 'secondary'}
                            size="sm"
                            onClick={() => void openReviewModal(item)}
                          >
                            {item.status === 'PENDING_REVIEW' ? 'Xét duyệt' : 'Xem chi tiết'}
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="px-5 py-3.5 border-t border-[#262626] bg-[#111111] flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#A3A3A3]">
                <span className="cv-tabular">
                  Trang <strong className="text-white">{page + 1}</strong> / {totalPages} · Tổng{' '}
                  <strong className="text-white">{totalElements}</strong> đơn
                </span>
                <div className="flex items-center gap-2">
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
      </BentoPanel>

      {/* Application Detail & Approve/Reject Modal */}
      <ModalDialog
        open={Boolean(selectedApp)}
        title="Chi tiết đơn đăng ký Huấn luyện viên"
        onClose={() => {
          if (reviewAction === null) setSelectedApp(null);
        }}
      >
        {selectedApp && (
          <div className="space-y-4">
            {reviewError && (
              <StateBanner
                kind="error"
                title="Không thể hoàn tất xét duyệt"
                message={reviewError}
              />
            )}

            <div className="rounded-[12px] border border-[#303030] bg-[#0D0D0D] p-4 text-[13px] space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-white">
                  {selectedApp.applicantDisplayName || selectedApp.applicantEmail}
                </span>
                <div className="flex items-center gap-1.5">
                  <AccountStatusBadge status={selectedApp.applicantAccountStatus} />
                  <Badge tone={applicationStatusTone(selectedApp.status)}>
                    {formatCoachApplicationStatusLabel(selectedApp.status)}
                  </Badge>
                </div>
              </div>
              <p className="text-[#A3A3A3]">{selectedApp.applicantEmail}</p>
              <p className="text-[#D4D4D4]">
                Chuyên môn:{' '}
                <strong className="text-white">
                  {formatProfessionalCategory(selectedApp.professionalCategory)}
                </strong>
              </p>
              <div className="pt-1 space-y-1">
                <p className="text-[12px] text-[#9E9E9E]">Kinh nghiệm &amp; chứng chỉ:</p>
                <p className="text-white leading-relaxed">{selectedApp.qualificationsSummary}</p>
              </div>
              {selectedApp.bio && (
                <div className="space-y-1">
                  <p className="text-[12px] text-[#9E9E9E]">Giới thiệu:</p>
                  <p className="text-[#D4D4D4] leading-relaxed">{selectedApp.bio}</p>
                </div>
              )}
              <p className="text-[12px] text-[#9E9E9E] cv-tabular">
                Nộp lúc: {formatDateTimeVn(selectedApp.submittedAt)}
                {selectedApp.reviewedAt ? ` · Xét duyệt: ${formatDateTimeVn(selectedApp.reviewedAt)}` : ''}
              </p>
              {detailLoading && (
                <p className="text-[11px] text-[#8E8E8E]">Đang đồng bộ chi tiết mới nhất...</p>
              )}
            </div>

            {selectedApp.status === 'PENDING_REVIEW' ? (
              <div className="space-y-4">
                <FormField
                  id="admin-approve-note"
                  label="Ghi chú phê duyệt (tùy chọn, tối đa 300 ký tự)"
                >
                  <TextAreaInput
                    id="admin-approve-note"
                    rows={2}
                    maxLength={300}
                    value={reviewNote}
                    onChange={(e) => setReviewNote(e.target.value)}
                    placeholder="Ghi chú nội bộ khi phê duyệt..."
                    disabled={reviewAction !== null}
                  />
                </FormField>

                <div className="flex justify-end">
                  <Button
                    variant="primary"
                    size="md"
                    disabled={reviewAction !== null}
                    onClick={() => void handleApprove()}
                  >
                    {reviewAction === 'approve' ? 'Đang phê duyệt...' : 'Phê duyệt nâng quyền Coach'}
                  </Button>
                </div>

                <div className="border-t border-[#2B2B2B] pt-4 space-y-3">
                  <FormField
                    id="admin-reject-reason"
                    label="Lý do từ chối (bắt buộc khi từ chối, 5–300 ký tự)"
                  >
                    <TextAreaInput
                      id="admin-reject-reason"
                      rows={2}
                      maxLength={300}
                      value={rejectionReason}
                      onChange={(e) => setRejectionReason(e.target.value)}
                      placeholder="Nêu rõ lý do để ứng viên bổ sung sau thời gian chờ 24 giờ..."
                      disabled={reviewAction !== null}
                    />
                  </FormField>
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="secondary"
                      size="md"
                      disabled={reviewAction !== null}
                      onClick={() => setSelectedApp(null)}
                    >
                      Đóng
                    </Button>
                    <Button
                      variant="danger"
                      size="md"
                      disabled={reviewAction !== null}
                      onClick={() => void handleReject()}
                    >
                      {reviewAction === 'reject' ? 'Đang từ chối...' : 'Từ chối đơn'}
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {selectedApp.reviewNote && (
                  <p className="text-[13px] text-[#D4D4D4]">
                    Ghi chú duyệt: <strong className="text-white">{selectedApp.reviewNote}</strong>
                  </p>
                )}
                {selectedApp.rejectionReason && (
                  <p className="text-[13px] text-[#FCA5A5]">
                    Lý do từ chối: <strong>{selectedApp.rejectionReason}</strong>
                  </p>
                )}
                <div className="flex justify-end">
                  <Button variant="primary" size="md" onClick={() => setSelectedApp(null)}>
                    Đóng
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </ModalDialog>
    </div>
  );
}
