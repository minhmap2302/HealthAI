import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  fetchAdminUsers,
  formatProfessionalCategory,
  type AdminUserItem
} from '../api/adminClient';
import {
  endAdminAssignment,
  fetchAdminAssignments,
  formatAssignmentStatusLabel,
  formatDateTimeVi,
  proposeAdminAssignment,
  type AssignmentResponse,
  type AssignmentStatus
} from '../api/assignmentClient';
import { ApiProblemError, isSessionRevokedError } from '../api/authClient';
import { useAuth } from '../auth/AuthContext';
import {
  Badge,
  BentoMetricCard,
  BentoPanel,
  BentoSectionHeader,
  Button,
  EmptyState,
  FormField,
  ModalDialog,
  NotificationBanner,
  SelectInput,
  StateBanner,
  TextInput,
  type BadgeTone
} from '../components/ui/Primitives';

function assignmentStatusTone(status: AssignmentStatus): BadgeTone {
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
 * Admin Coach–Client Assignment Management (/admin/assignments — CDL v1.3 Bento Space).
 * - Operational assignment metadata only; zero Client private health information.
 * - OD-08 deferred: never auto-terminates an existing ACTIVE assignment.
 * - Reuses shared ModalDialog (BUG-001 focus stability preserved) and CDL v1.3 primitives.
 */
export function AdminAssignmentsPage() {
  const { accessToken, handleSessionRevoked } = useAuth();

  const [assignments, setAssignments] = useState<AssignmentResponse[]>([]);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [statusFilter, setStatusFilter] = useState<AssignmentStatus | 'ALL'>('ALL');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  // Propose Assignment Modal state
  const [proposeOpen, setProposeOpen] = useState(false);
  const [eligibleCoaches, setEligibleCoaches] = useState<AdminUserItem[]>([]);
  const [eligibleClients, setEligibleClients] = useState<AdminUserItem[]>([]);
  const [participantsLoading, setParticipantsLoading] = useState(false);
  const [participantsError, setParticipantsError] = useState<string | null>(null);
  const [selectedCoachId, setSelectedCoachId] = useState('');
  const [selectedClientId, setSelectedClientId] = useState('');
  const [proposeSubmitting, setProposeSubmitting] = useState(false);
  const [proposeError, setProposeError] = useState<string | null>(null);
  const [proposeFieldErrors, setProposeFieldErrors] = useState<Record<string, string>>({});

  // End Assignment Modal state
  const [endTarget, setEndTarget] = useState<AssignmentResponse | null>(null);
  const [endReason, setEndReason] = useState('');
  const [endSubmitting, setEndSubmitting] = useState(false);
  const [endError, setEndError] = useState<string | null>(null);

  const loadAssignments = useCallback(async () => {
    if (!accessToken) {
      setLoading(false);
      setLoadError('Phiên xác thực chưa sẵn sàng. Vui lòng đăng nhập lại.');
      return;
    }

    setLoading(true);
    setLoadError(null);
    try {
      const res = await fetchAdminAssignments(accessToken, {
        status: statusFilter,
        page,
        size: 20
      });
      setAssignments(res.items);
      setPageSize(res.size > 0 ? res.size : 20);
      setTotalElements(res.totalElements);
      setTotalPages(res.totalPages);
    } catch (err) {
      if (isSessionRevokedError(err)) {
        handleSessionRevoked(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      if (err instanceof ApiProblemError) {
        setLoadError(err.messageVi);
      } else {
        setLoadError(
          'Không thể kết nối máy chủ dịch vụ — vui lòng kiểm tra lại kết nối và thử tải lại danh sách phân công.'
        );
      }
    } finally {
      setLoading(false);
    }
  }, [accessToken, statusFilter, page, handleSessionRevoked]);

  useEffect(() => {
    void loadAssignments();
  }, [loadAssignments]);

  const loadEligibleParticipants = useCallback(async () => {
    if (!accessToken) return;
    setParticipantsLoading(true);
    setParticipantsError(null);
    try {
      const [coachRes, clientRes] = await Promise.all([
        fetchAdminUsers(accessToken, { role: 'COACH', status: 'ACTIVE', size: 100 }),
        fetchAdminUsers(accessToken, { role: 'CLIENT', status: 'ACTIVE', size: 100 })
      ]);
      const activeCoaches = coachRes.items.filter(
        (u) => u.role === 'COACH' && u.accountStatus === 'ACTIVE'
      );
      const activeClients = clientRes.items.filter(
        (u) => u.role === 'CLIENT' && u.accountStatus === 'ACTIVE'
      );
      setEligibleCoaches(activeCoaches);
      setEligibleClients(activeClients);
    } catch (err) {
      if (isSessionRevokedError(err)) {
        setProposeOpen(false);
        handleSessionRevoked(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      if (err instanceof ApiProblemError) {
        setParticipantsError(err.messageVi);
      } else {
        setParticipantsError(
          'Không thể tải danh sách Huấn luyện viên và Khách hàng đủ điều kiện. Vui lòng thử lại.'
        );
      }
    } finally {
      setParticipantsLoading(false);
    }
  }, [accessToken, handleSessionRevoked]);

  function openProposeModal() {
    setSelectedCoachId('');
    setSelectedClientId('');
    setProposeError(null);
    setProposeFieldErrors({});
    setProposeOpen(true);
    void loadEligibleParticipants();
  }

  async function handleProposeSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (proposeSubmitting) return;

    setProposeError(null);
    setProposeFieldErrors({});

    const nextFieldErrors: Record<string, string> = {};
    const coachIdNum = Number(selectedCoachId);
    const clientIdNum = Number(selectedClientId);

    if (!selectedCoachId || !Number.isInteger(coachIdNum) || coachIdNum <= 0) {
      nextFieldErrors.coachId = 'Vui lòng chọn Huấn luyện viên đang hoạt động.';
    }
    if (!selectedClientId || !Number.isInteger(clientIdNum) || clientIdNum <= 0) {
      nextFieldErrors.clientId = 'Vui lòng chọn Khách hàng đang hoạt động.';
    }
    if (Object.keys(nextFieldErrors).length > 0) {
      setProposeFieldErrors(nextFieldErrors);
      setProposeError('Vui lòng chọn đầy đủ Huấn luyện viên và Khách hàng hợp lệ.');
      return;
    }

    if (!accessToken) {
      setProposeError('Phiên xác thực đã hết hạn. Vui lòng đăng nhập lại.');
      return;
    }

    setProposeSubmitting(true);
    try {
      const created = await proposeAdminAssignment(accessToken, {
        coachId: coachIdNum,
        clientId: clientIdNum
      });
      setProposeOpen(false);
      setActionFeedback(
        `Đã gửi đề xuất phân công #${created.id} ở trạng thái Chờ xác nhận. Khách hàng sẽ chủ động chấp nhận hoặc từ chối.`
      );
      await loadAssignments();
    } catch (err) {
      if (isSessionRevokedError(err)) {
        setProposeOpen(false);
        handleSessionRevoked(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      if (err instanceof ApiProblemError) {
        setProposeError(err.messageVi);
        setProposeFieldErrors(err.fieldErrors);
      } else {
        setProposeError(
          'Không thể kết nối máy chủ dịch vụ — chưa thể tạo đề xuất phân công lúc này.'
        );
      }
    } finally {
      setProposeSubmitting(false);
    }
  }

  function openEndModal(item: AssignmentResponse) {
    setEndTarget(item);
    setEndReason('');
    setEndError(null);
  }

  async function handleConfirmEndAssignment() {
    if (!endTarget || !accessToken || endSubmitting) return;

    setEndSubmitting(true);
    setEndError(null);
    try {
      await endAdminAssignment(accessToken, endTarget.id, {
        reason: endReason.trim() || undefined
      });
      const closedId = endTarget.id;
      setEndTarget(null);
      setActionFeedback(
        `Đã kết thúc phân công #${closedId}. Quyền truy cập của Huấn luyện viên và quyền chia sẻ dữ liệu gắn với phân công này đã được thu hồi ngay lập tức.`
      );
      await loadAssignments();
    } catch (err) {
      if (isSessionRevokedError(err)) {
        setEndTarget(null);
        handleSessionRevoked(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      if (err instanceof ApiProblemError) {
        setEndError(err.messageVi);
      } else {
        setEndError(
          'Không thể kết nối máy chủ dịch vụ — chưa thể kết thúc phân công lúc này.'
        );
      }
    } finally {
      setEndSubmitting(false);
    }
  }

  const kpis = useMemo(() => {
    const proposedOnPage = assignments.filter((a) => a.status === 'PROPOSED').length;
    const activeOnPage = assignments.filter((a) => a.status === 'ACTIVE').length;
    const consentedOnPage = assignments.filter(
      (a) => a.status === 'ACTIVE' && a.dataSharingConsentGranted
    ).length;
    return {
      queryTotal: totalElements || assignments.length,
      proposedOnPage,
      activeOnPage,
      consentedOnPage
    };
  }, [assignments, totalElements]);

  const pageScopeLabel = totalPages > 1 ? `Trang ${page + 1}` : 'Trang này';

  return (
    <div className="space-y-6">
      <BentoSectionHeader
        eyebrow="Không gian Điều phối Quản trị"
        title="Phân công Huấn luyện viên – Khách hàng"
        description="Đề xuất và theo dõi phân công đồng hành theo nguyên tắc tối đa một Huấn luyện viên hoạt động cho mỗi Khách hàng. Không hiển thị dữ liệu sức khỏe cá nhân."
        actions={
          <>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => void loadAssignments()}
              disabled={loading}
            >
              Tải lại
            </Button>
            <Button variant="primary" size="sm" onClick={openProposeModal}>
              + Đề xuất phân công mới
            </Button>
          </>
        }
      />

      {actionFeedback && (
        <NotificationBanner tone="success" onDismiss={() => setActionFeedback(null)}>
          {actionFeedback}
        </NotificationBanner>
      )}

      {/* Operational KPI Strip (orbital={false} for high-density Admin CDL v1.3) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <BentoMetricCard
          label="Phân công khớp bộ lọc"
          value={loading || loadError ? '—' : String(kpis.queryTotal)}
          meta="Chỉ gồm siêu dữ liệu vận hành, không có dữ liệu sức khỏe"
          scopeTag="Tổng truy vấn"
          orbital={false}
          accentTone="neutral"
        />
        <BentoMetricCard
          label="Đang chờ Khách hàng xác nhận"
          value={loading || loadError ? '—' : String(kpis.proposedOnPage)}
          meta="Khách hàng có toàn quyền chấp nhận hoặc từ chối"
          scopeTag={pageScopeLabel}
          orbital={false}
          accentTone="warning"
        />
        <BentoMetricCard
          label="Đang đồng hành hoạt động"
          value={loading || loadError ? '—' : String(kpis.activeOnPage)}
          meta="Tối đa một Huấn luyện viên hoạt động cho mỗi Khách hàng"
          scopeTag={pageScopeLabel}
          orbital={false}
          accentTone="success"
        />
        <BentoMetricCard
          label="Đã bật chia sẻ dữ liệu"
          value={loading || loadError ? '—' : String(kpis.consentedOnPage)}
          meta="Quyền chia sẻ tách biệt, do Khách hàng chủ động bật"
          scopeTag={pageScopeLabel}
          orbital={false}
          accentTone="success"
        />
      </div>

      {/* Main Assignment Management Surface */}
      <BentoPanel variant="elevated" className="overflow-hidden">
        <div className="px-4 sm:px-6 py-4 bg-[#111111]/95 border-b border-[#2B2B2B] flex flex-wrap items-center justify-between gap-3">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Lọc phân công theo trạng thái"
          >
            {(
              [
                { value: 'ALL', label: 'Tất cả trạng thái' },
                { value: 'PROPOSED', label: 'Chờ xác nhận' },
                { value: 'ACTIVE', label: 'Đang đồng hành' },
                { value: 'DECLINED', label: 'Đã từ chối' },
                { value: 'ENDED', label: 'Đã kết thúc' }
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

          <p className="text-[12px] text-[#9E9E9E]">
            Không tự động thay thế phân công đang hoạt động
          </p>
        </div>

        {loadError ? (
          <div className="p-5 sm:p-6">
            <StateBanner
              kind="error"
              title="Không thể tải danh sách phân công"
              message={loadError}
              action={
                <Button variant="secondary" size="sm" onClick={() => void loadAssignments()}>
                  Thử lại
                </Button>
              }
            />
          </div>
        ) : loading ? (
          <div
            className="p-10 text-center text-[13px] text-[#A3A3A3]"
            role="status"
            aria-live="polite"
          >
            Đang tải danh sách phân công...
          </div>
        ) : assignments.length === 0 ? (
          <div className="p-5 sm:p-6">
            <EmptyState
              title="Chưa có phân công nào phù hợp"
              description={
                statusFilter === 'ALL'
                  ? 'Chưa có đề xuất phân công nào được khởi tạo. Bạn có thể tạo đề xuất mới cho Huấn luyện viên và Khách hàng đang hoạt động.'
                  : 'Không có phân công nào ở trạng thái đã chọn. Bạn có thể chuyển sang xem tất cả trạng thái.'
              }
              action={
                statusFilter !== 'ALL' ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setPage(0);
                      setStatusFilter('ALL');
                    }}
                  >
                    Xem tất cả trạng thái
                  </Button>
                ) : (
                  <Button variant="primary" size="sm" onClick={openProposeModal}>
                    + Đề xuất phân công mới
                  </Button>
                )
              }
            />
          </div>
        ) : (
          <>
            <div
              data-testid="admin-assignments-table-scroll"
              className="overflow-auto max-h-[520px] cv-scroll-thin"
            >
              <table className="w-full min-w-[700px] text-left text-[13px] border-collapse">
                <thead className="sticky top-0 z-10 border-b border-[#2F2F2F] bg-[#141414]/95 backdrop-blur-sm text-[11px] uppercase tracking-[0.06em] text-[#A3A3A3]">
                  <tr>
                    <th className="px-2.5 py-3 font-medium">STT</th>
                    <th className="px-2.5 py-3 font-medium">Huấn luyện viên</th>
                    <th className="px-2.5 py-3 font-medium">Khách hàng</th>
                    <th className="px-2.5 py-3 font-medium">Trạng thái</th>
                    <th className="px-2.5 py-3 font-medium">Chia sẻ</th>
                    <th className="px-2.5 py-3 font-medium">Mốc thời gian</th>
                    <th className="px-2.5 py-3 font-medium text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#242424]">
                  {assignments.map((item, index) => {
                    const canEnd = item.status === 'PROPOSED' || item.status === 'ACTIVE';
                    const sequenceNumber = page * pageSize + index + 1;
                    return (
                      <tr key={item.id} className="hover:bg-white/[0.035] cv-transition">
                        <td className="px-2.5 py-3 cv-tabular whitespace-nowrap text-[#A3A3A3]">
                          {sequenceNumber}
                        </td>
                        <td className="px-2.5 py-3">
                          <div className="font-medium text-white">
                            {item.coachDisplayName || `HLV #${item.coachId}`}
                          </div>
                          {item.coachEmail && (
                            <div className="text-[12px] text-[#A3A3A3] max-w-[165px] truncate" title={item.coachEmail}>
                              {item.coachEmail}
                            </div>
                          )}
                          {item.coachCategory && (
                            <div className="mt-0.5 text-[11px] text-[#8E8E8E]">
                              {formatProfessionalCategory(item.coachCategory)}
                            </div>
                          )}
                        </td>
                        <td className="px-2.5 py-3">
                          <div className="font-medium text-white">
                            {item.clientDisplayName || `Khách hàng #${item.clientId}`}
                          </div>
                          {item.clientEmail && (
                            <div className="text-[12px] text-[#A3A3A3] max-w-[165px] truncate" title={item.clientEmail}>
                              {item.clientEmail}
                            </div>
                          )}
                        </td>
                        <td className="px-2.5 py-3 whitespace-nowrap">
                          <Badge tone={assignmentStatusTone(item.status)}>
                            {formatAssignmentStatusLabel(item.status)}
                          </Badge>
                        </td>
                        <td className="px-2.5 py-3 whitespace-nowrap">
                          {item.status === 'ACTIVE' ? (
                            item.dataSharingConsentGranted ? (
                              <Badge tone="success">Đã bật</Badge>
                            ) : (
                              <Badge tone="neutral">Chưa bật</Badge>
                            )
                          ) : (
                            <span className="text-[12px] text-[#8E8E8E]">—</span>
                          )}
                        </td>
                        <td className="px-2.5 py-3 cv-tabular whitespace-nowrap text-[12px] text-[#A3A3A3] space-y-0.5">
                          <div>Đề xuất: {formatDateTimeVi(item.proposedAt)}</div>
                          {item.activatedAt && (
                            <div className="text-[#D4D4D4]">
                              Kích hoạt: {formatDateTimeVi(item.activatedAt)}
                            </div>
                          )}
                          {item.endedAt && (
                            <div>Kết thúc: {formatDateTimeVi(item.endedAt)}</div>
                          )}
                        </td>
                        <td className="px-2.5 py-3 text-right whitespace-nowrap">
                          {canEnd ? (
                            <Button
                              variant="danger"
                              size="sm"
                              aria-label="Kết thúc phân công"
                              onClick={() => openEndModal(item)}
                            >
                              Kết thúc
                            </Button>
                          ) : (
                            <span className="text-[12px] text-[#787878]">Đã đóng</span>
                          )}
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
                  <strong className="text-white">{totalElements}</strong> phân công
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

      {/* Propose Assignment Modal */}
      <ModalDialog
        open={proposeOpen}
        title="Đề xuất phân công mới"
        onClose={() => {
          if (!proposeSubmitting) setProposeOpen(false);
        }}
      >
        <form onSubmit={handleProposeSubmit} className="space-y-4" noValidate>
          <p className="text-[13px] text-[#B0B0B0] leading-relaxed">
            Phân công mới được khởi tạo ở trạng thái <strong className="text-white">Chờ xác nhận</strong>.
            Khách hàng sẽ chủ động chấp nhận hoặc từ chối. Nếu Khách hàng đang có Huấn luyện viên hoạt động,
            vui lòng kết thúc phân công hiện tại trước khi đề xuất phân công mới.
          </p>

          {participantsError && (
            <StateBanner
              kind="error"
              title="Không thể tải danh sách người dùng đủ điều kiện"
              message={participantsError}
              action={
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => void loadEligibleParticipants()}
                  disabled={participantsLoading}
                >
                  Thử lại
                </Button>
              }
            />
          )}

          {proposeError && (
            <StateBanner
              kind="error"
              title="Không thể tạo đề xuất phân công"
              message={proposeError}
            />
          )}

          {participantsLoading ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-[12px] border border-[#2C2C2C] bg-[#0B0B0B] p-4 text-[13px] text-[#A3A3A3]"
            >
              Đang tải danh sách Huấn luyện viên và Khách hàng đang hoạt động...
            </div>
          ) : (
            <>
              <FormField
                id="propose-coach-select"
                label="Huấn luyện viên đủ điều kiện (Đang hoạt động)"
                hint={
                  eligibleCoaches.length === 0
                    ? 'Chưa có Huấn luyện viên nào ở trạng thái Đang hoạt động.'
                    : 'Chỉ hiển thị Huấn luyện viên đã kích hoạt tài khoản.'
                }
                error={proposeFieldErrors.coachId}
              >
                <SelectInput
                  id="propose-coach-select"
                  value={selectedCoachId}
                  onChange={(e) => setSelectedCoachId(e.target.value)}
                  hasError={Boolean(proposeFieldErrors.coachId)}
                  disabled={proposeSubmitting || eligibleCoaches.length === 0}
                >
                  <option value="">— Chọn Huấn luyện viên —</option>
                  {eligibleCoaches.map((coach) => (
                    <option key={coach.id} value={String(coach.id)}>
                      {(coach.displayName || coach.email) +
                        ` (${coach.email})` +
                        (coach.professionalCategory
                          ? ` · ${formatProfessionalCategory(coach.professionalCategory)}`
                          : '')}
                    </option>
                  ))}
                </SelectInput>
              </FormField>

              <FormField
                id="propose-client-select"
                label="Khách hàng đủ điều kiện (Đang hoạt động)"
                hint={
                  eligibleClients.length === 0
                    ? 'Chưa có Khách hàng nào ở trạng thái Đang hoạt động.'
                    : 'Mỗi Khách hàng chỉ có tối đa một Huấn luyện viên hoạt động tại một thời điểm.'
                }
                error={proposeFieldErrors.clientId}
              >
                <SelectInput
                  id="propose-client-select"
                  value={selectedClientId}
                  onChange={(e) => setSelectedClientId(e.target.value)}
                  hasError={Boolean(proposeFieldErrors.clientId)}
                  disabled={proposeSubmitting || eligibleClients.length === 0}
                >
                  <option value="">— Chọn Khách hàng —</option>
                  {eligibleClients.map((client) => (
                    <option key={client.id} value={String(client.id)}>
                      {(client.displayName || client.email) + ` (${client.email})`}
                    </option>
                  ))}
                </SelectInput>
              </FormField>
            </>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <Button
              variant="secondary"
              size="md"
              disabled={proposeSubmitting}
              onClick={() => setProposeOpen(false)}
            >
              Hủy
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={
                proposeSubmitting ||
                participantsLoading ||
                eligibleCoaches.length === 0 ||
                eligibleClients.length === 0
              }
            >
              {proposeSubmitting ? 'Đang gửi đề xuất...' : 'Gửi đề xuất phân công'}
            </Button>
          </div>
        </form>
      </ModalDialog>

      {/* End Assignment Confirmation Modal */}
      <ModalDialog
        open={Boolean(endTarget)}
        title="Xác nhận kết thúc phân công"
        onClose={() => {
          if (!endSubmitting) setEndTarget(null);
        }}
      >
        {endTarget && (
          <div className="space-y-4">
            {endError && (
              <StateBanner
                kind="error"
                title="Không thể kết thúc phân công"
                message={endError}
              />
            )}

            <div className="rounded-[12px] border border-[#303030] bg-[#0D0D0D] p-4 text-[13px] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-white cv-tabular">
                  Phân công #{endTarget.id}
                </span>
                <Badge tone={assignmentStatusTone(endTarget.status)}>
                  {formatAssignmentStatusLabel(endTarget.status)}
                </Badge>
              </div>
              <p className="text-[#D4D4D4]">
                Huấn luyện viên:{' '}
                <strong className="text-white">
                  {endTarget.coachDisplayName || endTarget.coachEmail || `#${endTarget.coachId}`}
                </strong>
              </p>
              <p className="text-[#D4D4D4]">
                Khách hàng:{' '}
                <strong className="text-white">
                  {endTarget.clientDisplayName || endTarget.clientEmail || `#${endTarget.clientId}`}
                </strong>
              </p>
            </div>

            <StateBanner
              kind="restricted"
              title="Thu hồi quyền truy cập ngay lập tức"
              message="Khi kết thúc phân công, trạng thái sẽ chuyển sang Đã kết thúc không thể hoàn tác. Quyền truy cập của Huấn luyện viên và quyền chia sẻ dữ liệu gắn với phân công này sẽ bị thu hồi ngay lập tức."
            />

            <FormField
              id="admin-end-assignment-reason"
              label="Lý do kết thúc (tùy chọn, tối đa 120 ký tự)"
              hint="Chỉ ghi nhận lý do vận hành, không nhập thông tin y khoa hay dữ liệu sức khỏe cá nhân."
            >
              <TextInput
                id="admin-end-assignment-reason"
                type="text"
                maxLength={120}
                value={endReason}
                onChange={(e) => setEndReason(e.target.value)}
                placeholder="Ví dụ: Điều chỉnh kế hoạch phân công..."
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
                {endSubmitting ? 'Đang xử lý...' : 'Xác nhận kết thúc phân công'}
              </Button>
            </div>
          </div>
        )}
      </ModalDialog>
    </div>
  );
}
