import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  fetchAdminUsers,
  formatProfessionalCategory,
  PROFESSIONAL_CATEGORY_OPTIONS,
  provisionCoach,
  updateAdminUserStatus,
  type AdminUserItem,
  type ProfessionalCategory,
  type ProvisionCoachResponse
} from '../api/adminClient';
import {
  ApiProblemError,
  isSessionRevokedError,
  type AccountStatus,
  type UserRole
} from '../api/authClient';
import { useAuth } from '../auth/AuthContext';
import {
  AccountStatusBadge,
  Badge,
  BentoMetricCard,
  BentoPanel,
  BentoSectionHeader,
  Button,
  EmptyState,
  ModalDialog,
  RoleBadge,
  StateBanner
} from '../components/ui/Primitives';

const VN_TIMEZONE = 'Asia/Ho_Chi_Minh';

function formatDateVi(iso?: string | null): string {
  if (!iso) return '—';
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleString('vi-VN', {
    timeZone: VN_TIMEZONE,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
}

function formatDateTimeSecondsVn(dateOrIso?: Date | string | null): string {
  if (!dateOrIso) return '—';
  const parsed = dateOrIso instanceof Date ? dateOrIso : new Date(dateOrIso);
  if (Number.isNaN(parsed.getTime())) return typeof dateOrIso === 'string' ? dateOrIso : '—';
  return parsed.toLocaleString('vi-VN', {
    timeZone: VN_TIMEZONE,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });
}

function formatRemainingCountdownVi(remainingMs: number): string {
  const clampedSec = Math.max(0, Math.floor(remainingMs / 1000));
  const hours = Math.floor(clampedSec / 3600);
  const minutes = Math.floor((clampedSec % 3600) / 60);
  const seconds = clampedSec % 60;
  const pad2 = (n: number) => String(n).padStart(2, '0');
  return `${pad2(hours)} giờ ${pad2(minutes)} phút ${pad2(seconds)} giây`;
}

/**
 * Evolved Admin Control Space (/admin/users — CDL V1.2 Bento Space).
 * - Distinct Bento Metric Cards with restrained orbital decoration & honest metric scope tags
 *   (clearly distinguishing query totals from current-page breakdowns).
 * - Sticky table header compatible with independent workspace scrolling.
 * - Preserves search, role/status filters, pagination, Coach provisioning (one-time 24h link),
 *   Suspend/Reactivate confirmation, and self-suspension protection.
 * - Zero private health PII.
 */
export function AdminUsersPage() {
  const { user: currentUser, accessToken, handleSessionRevoked } = useAuth();

  const [users, setUsers] = useState<AdminUserItem[]>([]);
  const [page, setPage] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<UserRole | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<AccountStatus | 'ALL'>('ALL');

  // Provision Coach Modal state
  const [provisionOpen, setProvisionOpen] = useState(false);
  const [coachEmail, setCoachEmail] = useState('');
  const [coachDisplayName, setCoachDisplayName] = useState('');
  const [coachCategory, setCoachCategory] = useState<ProfessionalCategory>('PERSONAL_TRAINER');
  const [coachBio, setCoachBio] = useState('');
  const [provisionSubmitting, setProvisionSubmitting] = useState(false);
  const [provisionError, setProvisionError] = useState<string | null>(null);
  const [provisionFieldErrors, setProvisionFieldErrors] = useState<Record<string, string>>({});
  const [provisionResult, setProvisionResult] = useState<ProvisionCoachResponse | null>(null);
  const [copiedTarget, setCopiedTarget] = useState<'link' | 'token' | null>(null);
  const [inviteClockNowMs, setInviteClockNowMs] = useState<number>(() => Date.now());

  // Suspend / Reactivate Modal state
  const [statusTarget, setStatusTarget] = useState<AdminUserItem | null>(null);
  const [statusReason, setStatusReason] = useState('');
  const [statusSubmitting, setStatusSubmitting] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);

  const loadUsers = useCallback(async () => {
    if (!accessToken) {
      setLoading(false);
      setLoadError('Phiên xác thực chưa sẵn sàng. Vui lòng đăng nhập lại.');
      return;
    }

    setLoading(true);
    setLoadError(null);
    try {
      const res = await fetchAdminUsers(accessToken, {
        q: searchQuery,
        role: roleFilter,
        status: statusFilter,
        page,
        size: 20
      });
      setUsers(res.items);
      setTotalElements(res.totalElements);
      setTotalPages(res.totalPages);
    } catch (err) {
      if (isSessionRevokedError(err)) {
        handleSessionRevoked(
          err instanceof ApiProblemError ? err.messageVi : undefined
        );
        return;
      }
      if (err instanceof ApiProblemError) {
        setLoadError(err.messageVi);
      } else {
        setLoadError(
          'Không thể kết nối máy chủ dịch vụ — vui lòng kiểm tra lại kết nối và thử tải lại danh sách.'
        );
      }
    } finally {
      setLoading(false);
    }
  }, [accessToken, searchQuery, roleFilter, statusFilter, page, handleSessionRevoked]);

  useEffect(() => {
    void loadUsers();
  }, [loadUsers]);

  // BUG-003: Live 1s countdown & Vietnam local clock for Coach invitation modal (strictly cleaned up)
  useEffect(() => {
    if (!provisionOpen || !provisionResult) {
      return;
    }
    setInviteClockNowMs(Date.now());
    const timer = window.setInterval(() => {
      setInviteClockNowMs(Date.now());
    }, 1000);
    return () => {
      window.clearInterval(timer);
    };
  }, [provisionOpen, provisionResult]);

  const visibleUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return users.filter((u) => {
      const matchRole = roleFilter === 'ALL' || u.role === roleFilter;
      const matchStatus = statusFilter === 'ALL' || u.accountStatus === statusFilter;
      const matchQuery =
        !q ||
        u.email.toLowerCase().includes(q) ||
        (u.displayName ?? '').toLowerCase().includes(q);
      return matchRole && matchStatus && matchQuery;
    });
  }, [users, searchQuery, roleFilter, statusFilter]);

  const kpis = useMemo(() => {
    const activeCoachesOnPage = users.filter(
      (u) => u.role === 'COACH' && u.accountStatus === 'ACTIVE'
    ).length;
    const invitedCoachesOnPage = users.filter(
      (u) => u.role === 'COACH' && u.accountStatus === 'INVITED'
    ).length;
    const suspendedOnPage = users.filter((u) => u.accountStatus === 'SUSPENDED').length;
    return {
      queryTotal: totalElements || users.length,
      activeCoachesOnPage,
      invitedCoachesOnPage,
      suspendedOnPage
    };
  }, [users, totalElements]);

  function openProvisionModal() {
    setCoachEmail('');
    setCoachDisplayName('');
    setCoachCategory('PERSONAL_TRAINER');
    setCoachBio('');
    setProvisionError(null);
    setProvisionFieldErrors({});
    setProvisionResult(null);
    setCopiedTarget(null);
    setProvisionOpen(true);
  }

  async function handleProvisionSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProvisionError(null);
    setProvisionFieldErrors({});

    const nextErrors: Record<string, string> = {};
    if (!coachEmail.trim() || !coachEmail.includes('@')) {
      nextErrors.email = 'Vui lòng nhập email hợp lệ của Huấn luyện viên.';
    }
    if (!coachDisplayName.trim()) {
      nextErrors.displayName = 'Vui lòng nhập tên hiển thị của Huấn luyện viên.';
    }
    if (Object.keys(nextErrors).length > 0) {
      setProvisionFieldErrors(nextErrors);
      setProvisionError('Vui lòng kiểm tra lại thông tin cấp tài khoản Huấn luyện viên.');
      return;
    }

    if (!accessToken) {
      setProvisionError('Phiên xác thực đã hết hạn. Vui lòng đăng nhập lại.');
      return;
    }

    setProvisionSubmitting(true);
    try {
      const result = await provisionCoach(accessToken, {
        email: coachEmail.trim(),
        displayName: coachDisplayName.trim(),
        professionalCategory: coachCategory,
        bio: coachBio.trim() || undefined
      });
      setProvisionResult(result);
      setActionFeedback(
        `Đã khởi tạo lời mời Huấn luyện viên cho ${coachEmail.trim()}. Hãy sao chép mã kích hoạt dùng một lần trước khi đóng hộp thoại.`
      );
      await loadUsers();
    } catch (err) {
      if (isSessionRevokedError(err)) {
        setProvisionOpen(false);
        handleSessionRevoked(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      if (err instanceof ApiProblemError) {
        setProvisionError(err.messageVi);
        setProvisionFieldErrors(err.fieldErrors);
      } else {
        setProvisionError(
          'Không thể kết nối máy chủ dịch vụ — vui lòng kiểm tra lại kết nối và thử lại.'
        );
      }
    } finally {
      setProvisionSubmitting(false);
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

  function openStatusModal(target: AdminUserItem) {
    setStatusTarget(target);
    setStatusReason('');
    setStatusError(null);
  }

  async function handleConfirmStatusChange() {
    if (!statusTarget || !accessToken) return;
    const nextStatus: 'ACTIVE' | 'SUSPENDED' =
      statusTarget.accountStatus === 'SUSPENDED' ? 'ACTIVE' : 'SUSPENDED';

    setStatusSubmitting(true);
    setStatusError(null);
    try {
      await updateAdminUserStatus(accessToken, statusTarget.id, {
        status: nextStatus,
        reason: statusReason.trim() || undefined
      });
      setStatusTarget(null);
      setActionFeedback(
        nextStatus === 'SUSPENDED'
          ? `Đã tạm khóa tài khoản ${statusTarget.email} và thu hồi phiên đăng nhập ngay lập tức.`
          : `Đã kích hoạt lại tài khoản ${statusTarget.email}.`
      );
      await loadUsers();
    } catch (err) {
      if (isSessionRevokedError(err)) {
        setStatusTarget(null);
        handleSessionRevoked(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      if (err instanceof ApiProblemError) {
        setStatusError(err.messageVi);
      } else {
        setStatusError(
          'Không thể kết nối máy chủ dịch vụ — không thể cập nhật trạng thái tài khoản lúc này.'
        );
      }
    } finally {
      setStatusSubmitting(false);
    }
  }

  const activationFullUrl = provisionResult
    ? `${typeof window !== 'undefined' ? window.location.origin : ''}${provisionResult.activationPath}`
    : '';

  const invitationExpiresAtMs = provisionResult?.invitationExpiresAt
    ? Date.parse(provisionResult.invitationExpiresAt)
    : Number.NaN;
  const invitationRemainingMs = Number.isFinite(invitationExpiresAtMs)
    ? Math.max(0, invitationExpiresAtMs - inviteClockNowMs)
    : null;
  const isInvitationExpired =
    invitationRemainingMs !== null && invitationRemainingMs <= 0;

  const pageScopeLabel = totalPages > 1 ? `Trang ${page + 1}` : 'Trang này';

  return (
    <div className="space-y-6">
      <BentoSectionHeader
        eyebrow="Không gian Điều phối Quản trị"
        title="Quản lý Tài khoản & Cấp Huấn luyện viên"
        description="Quản lý tài khoản vận hành, khởi tạo lời mời kích hoạt Huấn luyện viên dùng một lần và tạm khóa phiên truy cập tức thì. Hoàn toàn tách biệt khỏi dữ liệu sức khỏe cá nhân."
        actions={
          <>
            <Button variant="secondary" size="sm" onClick={() => void loadUsers()} disabled={loading}>
              Tải lại
            </Button>
            <Button variant="primary" size="sm" onClick={openProvisionModal}>
              + Cấp tài khoản Huấn luyện viên
            </Button>
          </>
        }
      />

      {actionFeedback && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-[14px] border border-[var(--color-cv-success-border)] bg-[var(--color-cv-success-bg)] px-4 py-3 text-[13px] text-[var(--color-cv-success-ink)] flex items-center justify-between gap-3"
        >
          <span>{actionFeedback}</span>
          <button
            type="button"
            onClick={() => setActionFeedback(null)}
            aria-label="Đóng thông báo"
            className="text-xs underline cursor-pointer shrink-0"
          >
            Đóng
          </button>
        </div>
      )}

      {/* Bento Metric Cards (Minimal Space Decoration for Dense Operational Clarity) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <BentoMetricCard
          label="Tài khoản khớp bộ lọc"
          value={loading || loadError ? '—' : String(kpis.queryTotal)}
          meta="Chỉ gồm siêu dữ liệu vận hành, không có dữ liệu sức khỏe"
          scopeTag="Tổng truy vấn"
          orbital={false}
          accentTone="neutral"
        />
        <BentoMetricCard
          label="Huấn luyện viên hoạt động"
          value={loading || loadError ? '—' : String(kpis.activeCoachesOnPage)}
          meta="Đã kích hoạt và cam kết phạm vi phi y khoa"
          scopeTag={pageScopeLabel}
          orbital={false}
          accentTone="success"
        />
        <BentoMetricCard
          label="Lời mời Coach chờ kích hoạt"
          value={loading || loadError ? '—' : String(kpis.invitedCoachesOnPage)}
          meta="Mã kích hoạt dùng một lần, hiệu lực tối đa 24 giờ"
          scopeTag={pageScopeLabel}
          orbital={false}
          accentTone="warning"
        />
        <BentoMetricCard
          label="Tài khoản đang tạm khóa"
          value={loading || loadError ? '—' : String(kpis.suspendedOnPage)}
          meta="Đã thu hồi phiên truy cập tức thì trên máy chủ"
          scopeTag={pageScopeLabel}
          orbital={false}
          accentTone="error"
        />
      </div>

      {/* Main Bento Control Surface: Filter Bar + Sticky-Header Operational Table */}
      <BentoPanel variant="elevated" className="overflow-hidden">
        <div className="px-4 sm:px-6 py-4 bg-[#111111]/95 border-b border-[#2B2B2B] flex flex-col xl:flex-row xl:items-center justify-between gap-3.5">
          <div className="flex flex-wrap items-center gap-3">
            <input
              type="search"
              aria-label="Tìm kiếm tài khoản theo tên hoặc email"
              value={searchQuery}
              onChange={(e) => {
                setPage(0);
                setSearchQuery(e.target.value);
              }}
              placeholder="Tìm theo tên hiển thị hoặc email..."
              className="w-full sm:w-72 rounded-[10px] border border-[#383838] bg-[#060606] px-3.5 py-2 text-[13px] text-white placeholder:text-[#737373]"
            />

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Lọc theo vai trò">
              {(
                [
                  { value: 'ALL', label: 'Tất cả vai trò' },
                  { value: 'ADMIN', label: 'Quản trị' },
                  { value: 'COACH', label: 'Huấn luyện viên' },
                  { value: 'CLIENT', label: 'Khách hàng' }
                ] as const
              ).map((r) => (
                <button
                  key={r.value}
                  type="button"
                  onClick={() => {
                    setPage(0);
                    setRoleFilter(r.value);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium cursor-pointer cv-transition ${
                    roleFilter === r.value
                      ? 'bg-white text-[#050505]'
                      : 'bg-[#171717] border border-[#303030] text-[#A3A3A3] hover:text-white hover:border-[#454545]'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <label htmlFor="admin-status-filter" className="text-[12px] text-[#A3A3A3] shrink-0">
              Trạng thái:
            </label>
            <select
              id="admin-status-filter"
              value={statusFilter}
              onChange={(e) => {
                setPage(0);
                setStatusFilter(e.target.value as AccountStatus | 'ALL');
              }}
              className="rounded-[10px] border border-[#383838] bg-[#060606] px-3 py-1.5 text-[13px] text-white"
            >
              <option value="ALL">Tất cả trạng thái</option>
              <option value="ACTIVE">Đang hoạt động</option>
              <option value="INVITED">Chờ kích hoạt</option>
              <option value="SUSPENDED">Đang tạm khóa</option>
            </select>
          </div>
        </div>

        {loadError ? (
          <div className="p-5 sm:p-6">
            <StateBanner
              kind="error"
              title="Không thể tải danh sách tài khoản"
              message={loadError}
              action={
                <Button variant="secondary" size="sm" onClick={() => void loadUsers()}>
                  Thử lại
                </Button>
              }
            />
          </div>
        ) : loading ? (
          <div className="p-10 text-center text-[13px] text-[#A3A3A3]" role="status" aria-live="polite">
            Đang tải danh sách tài khoản vận hành...
          </div>
        ) : visibleUsers.length === 0 ? (
          <div className="p-5 sm:p-6">
            <EmptyState
              title="Không tìm thấy tài khoản phù hợp"
              description="Chưa có tài khoản nào khớp bộ lọc hiện tại. Bạn có thể xóa bộ lọc hoặc cấp lời mời Huấn luyện viên mới."
              action={
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setPage(0);
                    setSearchQuery('');
                    setRoleFilter('ALL');
                    setStatusFilter('ALL');
                  }}
                >
                  Đặt lại bộ lọc
                </Button>
              }
            />
          </div>
        ) : (
          <>
            <div
              data-testid="admin-users-table-scroll"
              className="overflow-auto max-h-[520px] cv-scroll-thin"
            >
              <table className="w-full min-w-[720px] text-left text-[13px] border-collapse">
                <thead className="sticky top-0 z-10 border-b border-[#2F2F2F] bg-[#141414]/95 backdrop-blur-sm text-[11px] uppercase tracking-[0.06em] text-[#A3A3A3]">
                  <tr>
                    <th className="px-3.5 py-3.5 font-medium">Tên hiển thị</th>
                    <th className="px-3.5 py-3.5 font-medium">Email</th>
                    <th className="px-3.5 py-3.5 font-medium">Vai trò</th>
                    <th className="px-3.5 py-3.5 font-medium">Trạng thái</th>
                    <th className="px-3.5 py-3.5 font-medium">Ngày tạo</th>
                    <th className="px-3.5 py-3.5 font-medium text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#242424]">
                  {visibleUsers.map((item) => {
                    const isSelf =
                      currentUser !== null &&
                      (item.id === currentUser.id || item.email === currentUser.email);
                    const canSuspend = item.accountStatus === 'ACTIVE';
                    const canReactivate = item.accountStatus === 'SUSPENDED';

                    return (
                      <tr key={item.id} className="hover:bg-white/[0.035] cv-transition">
                        <td className="px-3.5 py-3.5">
                          <div className="font-medium text-white">
                            {item.displayName || '—'}
                            {isSelf && (
                              <span className="ml-2 rounded-full border border-[#383838] bg-[#1A1A1A] px-2 py-0.5 text-[10px] font-medium text-[#D4D4D4]">
                                Bạn
                              </span>
                            )}
                          </div>
                          {item.role === 'COACH' && item.professionalCategory && (
                            <div className="mt-0.5 text-[11px] text-[#8E8E8E]">
                              {formatProfessionalCategory(item.professionalCategory)}
                            </div>
                          )}
                        </td>
                        <td className="px-3.5 py-3.5 text-[#D4D4D4] max-w-[230px] truncate" title={item.email}>
                          {item.email}
                        </td>
                        <td className="px-3.5 py-3.5 whitespace-nowrap">
                          <RoleBadge role={item.role} />
                        </td>
                        <td className="px-3.5 py-3.5 whitespace-nowrap">
                          <AccountStatusBadge status={item.accountStatus} />
                        </td>
                        <td className="px-3.5 py-3.5 cv-tabular whitespace-nowrap text-[#A3A3A3]">
                          {formatDateVi(item.createdAt)}
                        </td>
                        <td className="px-3.5 py-3.5 text-right whitespace-nowrap">
                          {canSuspend ? (
                            <Button
                              variant="danger"
                              size="sm"
                              disabled={isSelf}
                              title={
                                isSelf
                                  ? 'Không thể tự tạm khóa tài khoản của chính bạn'
                                  : `Tạm khóa tài khoản ${item.email}`
                              }
                              onClick={() => openStatusModal(item)}
                            >
                              Tạm khóa
                            </Button>
                          ) : canReactivate ? (
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => openStatusModal(item)}
                            >
                              Kích hoạt lại
                            </Button>
                          ) : (
                            <span className="text-[12px] text-[#787878]">Chờ kích hoạt</span>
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
                  <strong className="text-white">{totalElements}</strong> tài khoản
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

      {/* Provision Coach Modal */}
      <ModalDialog
        open={provisionOpen}
        title="Cấp tài khoản Huấn luyện viên mới"
        onClose={() => setProvisionOpen(false)}
      >
        {provisionResult ? (
          <div className="space-y-4">
            <StateBanner
              kind="restricted"
              title="Chỉ hiển thị duy nhất một lần (hiệu lực 24 giờ)"
              message="Mã kích hoạt gốc không được lưu lại trên hệ thống. Hãy sao chép đường dẫn hoặc mã kích hoạt bên dưới và gửi qua kênh an toàn cho Huấn luyện viên trước khi đóng cửa sổ này."
            />

            {isInvitationExpired && (
              <StateBanner
                kind="error"
                title="Lời mời kích hoạt đã hết hạn"
                message="Đường dẫn và mã kích hoạt này đã quá thời hạn hiệu lực do máy chủ cấp. Các thao tác sao chép đã bị vô hiệu hóa — vui lòng khởi tạo lời mời mới."
              />
            )}

            {/* BUG-003: Authoritative server expiration + Vietnam timezone clock + live countdown */}
            <div
              data-testid="invitation-time-panel"
              className="rounded-[12px] border border-[#303030] bg-[#0B0B0B] p-4 text-[13px] space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[12px] font-medium text-[#D4D4D4]">
                  Thời hạn hiệu lực (Múi giờ Việt Nam · GMT+7)
                </span>
                {isInvitationExpired ? (
                  <Badge tone="error">Đã hết hạn</Badge>
                ) : (
                  <Badge tone="warning">Đang hiệu lực</Badge>
                )}
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[12px]">
                <div className="rounded-[10px] border border-[#242424] bg-[#111111] p-2.5">
                  <dt className="text-[#9E9E9E]">Giờ hiện tại (Việt Nam)</dt>
                  <dd className="mt-0.5 font-medium text-white cv-tabular">
                    {formatDateTimeSecondsVn(new Date(inviteClockNowMs))}
                  </dd>
                </div>
                <div className="rounded-[10px] border border-[#242424] bg-[#111111] p-2.5">
                  <dt className="text-[#9E9E9E]">Hết hạn thực tế (theo máy chủ)</dt>
                  <dd className="mt-0.5 font-medium text-white cv-tabular">
                    {provisionResult.invitationExpiresAt
                      ? formatDateTimeSecondsVn(provisionResult.invitationExpiresAt)
                      : '—'}
                  </dd>
                </div>
              </dl>

              <div className="rounded-[10px] border border-[#292929] bg-[#141414] px-3 py-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[12px] text-[#B0B0B0]">Thời gian còn lại</span>
                <span
                  data-testid="invitation-countdown"
                  className={`text-[13px] font-semibold cv-tabular ${
                    isInvitationExpired ? 'text-[#FCA5A5]' : 'text-[#FCD34D]'
                  }`}
                >
                  {invitationRemainingMs === null
                    ? '—'
                    : isInvitationExpired
                      ? '00 giờ 00 phút 00 giây (Đã hết hạn)'
                      : formatRemainingCountdownVi(invitationRemainingMs)}
                </span>
              </div>

              <p className="text-[11.5px] text-[#8E8E8E] leading-relaxed">
                Mốc hết hạn được lấy trực tiếp từ máy chủ và không tự gia hạn theo đồng hồ trình duyệt.
              </p>
            </div>

            <div className="space-y-3 rounded-[12px] border border-[#303030] bg-[#0D0D0D] p-4 text-[13px]">
              <div className="space-y-1">
                <p className="text-[12px] text-[#A3A3A3]">Đường dẫn kích hoạt một lần</p>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    disabled={isInvitationExpired}
                    aria-label="Đường dẫn kích hoạt"
                    value={activationFullUrl}
                    className="w-full rounded-[8px] border border-[#383838] bg-[#050505] px-3 py-2 text-[12px] text-white font-mono disabled:opacity-45"
                  />
                  <Button
                    variant="primary"
                    size="sm"
                    disabled={isInvitationExpired}
                    onClick={() => void handleCopyText(activationFullUrl, 'link')}
                  >
                    {copiedTarget === 'link' ? 'Đã sao chép' : 'Sao chép link'}
                  </Button>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-[12px] text-[#A3A3A3]">Mã kích hoạt (Token)</p>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    disabled={isInvitationExpired}
                    aria-label="Mã kích hoạt"
                    value={provisionResult.oneTimeActivationToken}
                    className="w-full rounded-[8px] border border-[#383838] bg-[#050505] px-3 py-2 text-[12px] text-white font-mono disabled:opacity-45"
                  />
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={isInvitationExpired}
                    onClick={() =>
                      void handleCopyText(provisionResult.oneTimeActivationToken, 'token')
                    }
                  >
                    {copiedTarget === 'token' ? 'Đã sao chép' : 'Sao chép mã'}
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <Button variant="primary" size="md" onClick={() => setProvisionOpen(false)}>
                Tôi đã lưu mã kích hoạt
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleProvisionSubmit} className="space-y-4" noValidate>
            {provisionError && (
              <div
                role="alert"
                className="rounded-[10px] border border-[var(--color-cv-error-border)] bg-[var(--color-cv-error-bg)] px-4 py-3 text-[13px] text-[var(--color-cv-error-ink)]"
              >
                {provisionError}
              </div>
            )}

            <div>
              <label htmlFor="coach-email" className="block text-[13px] font-medium text-white mb-1.5">
                Email Huấn luyện viên
              </label>
              <input
                id="coach-email"
                type="email"
                value={coachEmail}
                onChange={(e) => setCoachEmail(e.target.value)}
                placeholder="coach@example.vn"
                className="w-full rounded-[8px] border border-[#383838] bg-[#0D0D0D] px-3.5 py-2 text-[14px] text-white placeholder:text-[#737373]"
              />
              {provisionFieldErrors.email && (
                <p className="mt-1 text-[12px] text-[#FCA5A5]">{provisionFieldErrors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="coach-displayname" className="block text-[13px] font-medium text-white mb-1.5">
                Tên hiển thị
              </label>
              <input
                id="coach-displayname"
                type="text"
                maxLength={120}
                value={coachDisplayName}
                onChange={(e) => setCoachDisplayName(e.target.value)}
                placeholder="Ví dụ: HLV Phạm Gia Huy"
                className="w-full rounded-[8px] border border-[#383838] bg-[#0D0D0D] px-3.5 py-2 text-[14px] text-white placeholder:text-[#737373]"
              />
              {provisionFieldErrors.displayName && (
                <p className="mt-1 text-[12px] text-[#FCA5A5]">{provisionFieldErrors.displayName}</p>
              )}
            </div>

            <div>
              <label htmlFor="coach-category" className="block text-[13px] font-medium text-white mb-1.5">
                Phân loại chuyên môn
              </label>
              <select
                id="coach-category"
                value={coachCategory}
                onChange={(e) => setCoachCategory(e.target.value as ProfessionalCategory)}
                className="w-full rounded-[8px] border border-[#383838] bg-[#0D0D0D] px-3.5 py-2 text-[14px] text-white"
              >
                {PROFESSIONAL_CATEGORY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="coach-bio" className="block text-[13px] font-medium text-white mb-1.5">
                Giới thiệu ngắn (tùy chọn)
              </label>
              <textarea
                id="coach-bio"
                rows={3}
                maxLength={400}
                value={coachBio}
                onChange={(e) => setCoachBio(e.target.value)}
                placeholder="Chuyên môn hướng dẫn dinh dưỡng và tập luyện phi lâm sàng..."
                className="w-full rounded-[8px] border border-[#383838] bg-[#0D0D0D] px-3.5 py-2 text-[14px] text-white placeholder:text-[#737373]"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="secondary" size="md" onClick={() => setProvisionOpen(false)}>
                Hủy
              </Button>
              <Button type="submit" variant="primary" size="md" disabled={provisionSubmitting}>
                {provisionSubmitting ? 'Đang khởi tạo...' : 'Tạo lời mời kích hoạt'}
              </Button>
            </div>
          </form>
        )}
      </ModalDialog>

      {/* Suspend / Reactivate Confirmation Modal */}
      <ModalDialog
        open={Boolean(statusTarget)}
        title={
          statusTarget?.accountStatus === 'SUSPENDED'
            ? 'Xác nhận kích hoạt lại tài khoản'
            : 'Xác nhận tạm khóa tài khoản'
        }
        onClose={() => setStatusTarget(null)}
      >
        {statusTarget && (
          <div className="space-y-4">
            {statusError && (
              <div
                role="alert"
                className="rounded-[10px] border border-[var(--color-cv-error-border)] bg-[var(--color-cv-error-bg)] px-4 py-3 text-[13px] text-[var(--color-cv-error-ink)]"
              >
                {statusError}
              </div>
            )}

            <div className="rounded-[12px] border border-[#303030] bg-[#0D0D0D] p-4 text-[13px] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-white">
                  {statusTarget.displayName || statusTarget.email}
                </span>
                <RoleBadge role={statusTarget.role} />
              </div>
              <p className="text-[#A3A3A3]">{statusTarget.email}</p>
            </div>

            {statusTarget.accountStatus !== 'SUSPENDED' ? (
              <StateBanner
                kind="restricted"
                title="Thu hồi phiên đăng nhập ngay lập tức"
                message="Khi tạm khóa, toàn bộ phiên truy cập hiện tại của tài khoản này sẽ bị vô hiệu hóa ngay lập tức và người dùng không thể đăng nhập cho đến khi được kích hoạt lại."
              />
            ) : (
              <p className="text-[13px] text-[#A3A3A3] leading-relaxed">
                Tài khoản sẽ được khôi phục trạng thái hoạt động và người dùng có thể đăng nhập lại.
              </p>
            )}

            <div>
              <label htmlFor="status-reason" className="block text-[13px] font-medium text-white mb-1.5">
                Ghi chú lý do (tùy chọn)
              </label>
              <input
                id="status-reason"
                type="text"
                maxLength={200}
                value={statusReason}
                onChange={(e) => setStatusReason(e.target.value)}
                placeholder="Nhập lý do vận hành..."
                className="w-full rounded-[8px] border border-[#383838] bg-[#0D0D0D] px-3.5 py-2 text-[14px] text-white placeholder:text-[#737373]"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="secondary" size="md" onClick={() => setStatusTarget(null)}>
                Hủy
              </Button>
              <Button
                variant={statusTarget.accountStatus === 'SUSPENDED' ? 'primary' : 'danger'}
                size="md"
                disabled={statusSubmitting}
                onClick={() => void handleConfirmStatusChange()}
              >
                {statusSubmitting
                  ? 'Đang cập nhật...'
                  : statusTarget.accountStatus === 'SUSPENDED'
                    ? 'Xác nhận kích hoạt lại'
                    : 'Xác nhận tạm khóa'}
              </Button>
            </div>
          </div>
        )}
      </ModalDialog>
    </div>
  );
}

export function AdminUpcomingSection({
  title,
  description
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="space-y-6">
      <BentoSectionHeader
        eyebrow="Không gian Điều phối Quản trị"
        title={title}
        description={description}
        actions={<Badge tone="neutral">Đang hoàn thiện ở giai đoạn tiếp theo</Badge>}
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <BentoPanel variant="elevated" orbital="corner" className="lg:col-span-8 p-6">
          <EmptyState
            title="Tính năng đang chuẩn bị mở trong giai đoạn kế tiếp"
            description="Hiện tại bạn có thể sử dụng đầy đủ chức năng Quản lý Tài khoản & Cấp Huấn luyện viên ở mục đầu tiên."
          />
        </BentoPanel>
        <BentoPanel variant="base" className="lg:col-span-4 p-5 sm:p-6 space-y-3">
          <Badge tone="brand">Ranh giới Quản trị</Badge>
          <h2 className="text-[15px] font-semibold text-white">Tách biệt dữ liệu sức khỏe</h2>
          <p className="text-[13px] text-[#A3A3A3] leading-relaxed">
            Mọi công cụ quản trị vận hành chỉ xử lý dữ liệu điều phối tài khoản và danh mục chuẩn, không truy cập hồ sơ sức khỏe cá nhân.
          </p>
        </BentoPanel>
      </div>
    </div>
  );
}
