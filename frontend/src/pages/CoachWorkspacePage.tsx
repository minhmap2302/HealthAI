import { useCallback, useEffect, useState } from 'react';
import {
  checkCoachClientAccess,
  fetchAuthorizedCoachClients,
  formatDateTimeVi,
  isCoachAccessDeniedError,
  type AuthorizedCoachClientItem,
  type CoachClientAccessCheckResponse
} from '../api/assignmentClient';
import {
  ApiProblemError,
  fetchCurrentUser,
  isSessionRevokedError
} from '../api/authClient';
import { useAuth } from '../auth/AuthContext';
import { CoachReferralsPanel } from '../components/CoachReferralsPanel';
import {
  AccountStatusBadge,
  Badge,
  BentoMetricCard,
  BentoPanel,
  BentoSectionHeader,
  Button,
  EmptyState,
  NotificationBanner,
  RoleBadge,
  StateBanner
} from '../components/ui/Primitives';

/**
 * Evolved Coach Coaching Space (/coach — CDL v1.3 Bento Space).
 * - Coherent Monochrome Bento Space language inside the shared fixed-sidebar LayoutShell.
 * - Preserves live GET /api/v1/auth/me verification & immediate suspension revocation.
 * - Loads strictly authorized ACTIVE + consented Clients from GET /api/v1/coach/clients.
 * - Supports live ReBAC verification via GET /api/v1/coach/clients/{clientId}/access-check
 *   and immediately refreshes/invalidates the roster on 403 COACH_ACCESS_DENIED_OR_REVOKED.
 * - Zero fabricated health metrics, meal logs, nutrition targets, or notifications.
 */
export function CoachWorkspacePage() {
  const { user, accessToken, handleSessionRevoked } = useAuth();
  const [verifying, setVerifying] = useState(false);
  const [sessionState, setSessionState] = useState<'idle' | 'verified' | 'offline'>('idle');

  const [clients, setClients] = useState<AuthorizedCoachClientItem[]>([]);
  const [clientTotal, setClientTotal] = useState<number>(0);
  const [clientsLoading, setClientsLoading] = useState(false);
  const [clientsError, setClientsError] = useState<string | null>(null);

  const [checkingClientId, setCheckingClientId] = useState<number | null>(null);
  const [accessCheckResult, setAccessCheckResult] = useState<CoachClientAccessCheckResponse | null>(null);
  const [accessCheckError, setAccessCheckError] = useState<string | null>(null);

  const loadWorkspace = useCallback(async () => {
    if (!accessToken) return;
    setVerifying(true);
    setClientsLoading(true);
    setClientsError(null);

    const [meResult, clientsResult] = await Promise.allSettled([
      fetchCurrentUser(accessToken),
      fetchAuthorizedCoachClients(accessToken)
    ]);

    if (meResult.status === 'rejected') {
      if (isSessionRevokedError(meResult.reason)) {
        setVerifying(false);
        setClientsLoading(false);
        handleSessionRevoked(
          meResult.reason instanceof ApiProblemError
            ? meResult.reason.messageVi
            : 'Phiên đăng nhập không còn hiệu lực hoặc tài khoản đã bị tạm khóa.'
        );
        return;
      }
      setSessionState('offline');
    } else {
      setSessionState('verified');
    }

    if (clientsResult.status === 'fulfilled') {
      setClients(clientsResult.value.items);
      setClientTotal(clientsResult.value.total);
    } else {
      const err = clientsResult.reason;
      if (isCoachAccessDeniedError(err)) {
        setClients([]);
        setClientTotal(0);
        setClientsError(
          err instanceof ApiProblemError
            ? err.messageVi
            : 'Bạn không có quyền truy cập danh sách học viên lúc này.'
        );
      } else if (isSessionRevokedError(err)) {
        setVerifying(false);
        setClientsLoading(false);
        handleSessionRevoked(
          err instanceof ApiProblemError
            ? err.messageVi
            : 'Phiên đăng nhập không còn hiệu lực hoặc tài khoản đã bị tạm khóa.'
        );
        return;
      } else if (err instanceof ApiProblemError) {
        setClientsError(err.messageVi);
      } else {
        setClientsError(
          'Không thể tải danh sách học viên được ủy quyền lúc này. Vui lòng thử làm mới lại.'
        );
      }
    }

    setVerifying(false);
    setClientsLoading(false);
  }, [accessToken, handleSessionRevoked]);

  useEffect(() => {
    void loadWorkspace();
  }, [loadWorkspace]);

  async function handleCheckClientAccess(client: AuthorizedCoachClientItem) {
    if (!accessToken || checkingClientId !== null) return;
    setCheckingClientId(client.clientId);
    setAccessCheckResult(null);
    setAccessCheckError(null);
    try {
      const res = await checkCoachClientAccess(accessToken, client.clientId);
      setAccessCheckResult(res);
    } catch (err) {
      if (isCoachAccessDeniedError(err)) {
        setAccessCheckError(
          err instanceof ApiProblemError
            ? err.messageVi
            : 'Quyền truy cập học viên đã bị thu hồi hoặc không còn hiệu lực.'
        );
        // Immediately invalidate and refresh the roster to reflect server authorization
        await loadWorkspace();
        return;
      }
      if (isSessionRevokedError(err)) {
        handleSessionRevoked(
          err instanceof ApiProblemError
            ? err.messageVi
            : 'Phiên đăng nhập không còn hiệu lực hoặc tài khoản đã bị tạm khóa.'
        );
        return;
      }
      setAccessCheckError(
        err instanceof ApiProblemError
          ? err.messageVi
          : 'Không thể kiểm tra quyền truy cập học viên lúc này.'
      );
    } finally {
      setCheckingClientId(null);
    }
  }

  return (
    <div className="space-y-6">
      <BentoSectionHeader
        eyebrow="Không gian Huấn luyện viên"
        title={
          user?.displayName
            ? `Xin chào, ${user.displayName}`
            : 'Không gian làm việc Huấn luyện viên'
        }
        description="Theo dõi học viên đã chấp nhận phân công và chủ động bật quyền chia sẻ dữ liệu trong phạm vi phi y khoa minh bạch."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <RoleBadge role="COACH" />
            {user && <AccountStatusBadge status={user.accountStatus} />}
            {sessionState === 'verified' && <Badge tone="success">Phiên xác thực hợp lệ</Badge>}
            <Button
              variant="secondary"
              size="sm"
              disabled={verifying || clientsLoading}
              onClick={() => void loadWorkspace()}
            >
              {verifying || clientsLoading ? 'Đang kiểm tra...' : 'Làm mới phiên'}
            </Button>
          </div>
        }
      />

      {/* Honest Bento Operational Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <BentoMetricCard
          label="Học viên được phân công"
          value={clientsLoading ? '—' : String(clientTotal)}
          meta="Chỉ tính học viên đang đồng hành và đã bật chia sẻ dữ liệu"
          scopeTag="Được ủy quyền"
          accentTone={clientTotal > 0 ? 'success' : 'neutral'}
        />
        <BentoMetricCard
          label="Trạng thái phiên xác thực"
          value={
            verifying
              ? 'Đang kiểm tra'
              : sessionState === 'verified'
                ? 'Hợp lệ'
                : sessionState === 'offline'
                  ? 'Ngoại tuyến'
                  : 'Sẵn sàng'
          }
          meta="Kiểm tra trực tiếp theo trạng thái tài khoản trên máy chủ"
          scopeTag="Trực tiếp"
          accentTone={sessionState === 'verified' ? 'success' : 'neutral'}
        />
        <BentoMetricCard
          label="Phạm vi chuyên môn"
          value="Phi y khoa"
          meta="Hỗ trợ dinh dưỡng & thể hình, không chẩn đoán hay kê đơn"
          scopeTag="Đã cam kết"
          accentTone="warning"
        />
      </div>

      {/* Asymmetric Bento Space Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Primary Large Bento Panel: Authorized Client Roster */}
        <BentoPanel variant="elevated" className="lg:col-span-8 p-6 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-cv-gold)]">
                Danh sách học viên đồng hành
              </p>
              <h2 className="mt-0.5 text-[18px] font-semibold text-white">
                Quản lý học viên được ủy quyền
              </h2>
            </div>
            <Badge tone={clientTotal > 0 ? 'success' : 'neutral'}>
              {clientTotal} học viên
            </Badge>
          </div>

          {accessCheckResult && (
            <NotificationBanner tone="success" onDismiss={() => setAccessCheckResult(null)}>
              Đã xác minh ủy quyền truy cập cho{' '}
              <strong>{accessCheckResult.clientDisplayName || `Học viên #${accessCheckResult.clientId}`}</strong>.
              Phạm vi xem dữ liệu lịch sử tính từ:{' '}
              <span className="cv-tabular font-semibold">
                {formatDateTimeVi(
                  accessCheckResult.historicalVisibilityBoundary ?? accessCheckResult.activatedAt
                )}
              </span>
              . Chi tiết hồ sơ sức khỏe và nhật ký bữa ăn sẽ mở trong giai đoạn tiếp theo.
            </NotificationBanner>
          )}

          {accessCheckError && (
            <StateBanner
              kind="error"
              title="Quyền truy cập học viên bị từ chối hoặc đã thu hồi"
              message={accessCheckError}
              action={
                <Button variant="secondary" size="sm" onClick={() => setAccessCheckError(null)}>
                  Đóng
                </Button>
              }
            />
          )}

          {clientsError && (
            <StateBanner
              kind="error"
              title="Không thể tải danh sách học viên"
              message={clientsError}
              action={
                <Button variant="secondary" size="sm" onClick={() => void loadWorkspace()}>
                  Thử lại
                </Button>
              }
            />
          )}

          {clientsLoading && clients.length === 0 ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-[14px] border border-[#2C2C2C] bg-[#0B0B0B] p-8 text-center text-[13px] text-[#A3A3A3]"
            >
              Đang tải danh sách học viên được ủy quyền...
            </div>
          ) : clients.length === 0 ? (
            <EmptyState
              title="Chưa có học viên nào được phân công hoặc đồng ý chia sẻ dữ liệu"
              description="Học viên chỉ xuất hiện tại đây sau khi chấp nhận phân công và chủ động bật quyền chia sẻ dữ liệu. Khi học viên thu hồi quyền chia sẻ hoặc kết thúc đồng hành, quyền xem sẽ dừng ngay lập tức."
            />
          ) : (
            <div className="space-y-3">
              {clients.map((client) => {
                const isChecking = checkingClientId === client.clientId;
                return (
                  <div
                    key={client.assignmentId}
                    className="rounded-[14px] border border-[#2F2F2F] bg-[#0B0B0B]/90 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[15px] font-semibold text-white">
                          {client.clientDisplayName || `Học viên #${client.clientId}`}
                        </span>
                        <Badge tone="success">Đã bật chia sẻ dữ liệu</Badge>
                      </div>
                      <p className="text-[13px] text-[#B0B0B0] truncate">{client.clientEmail}</p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[#9E9E9E] cv-tabular">
                        <span>
                          Phạm vi xem từ:{' '}
                          <strong className="text-[#D4D4D4]">{formatDateTimeVi(client.activatedAt)}</strong>
                        </span>
                        <span>Cấp quyền: {formatDateTimeVi(client.consentGrantedAt)}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <Button
                        variant="secondary"
                        size="sm"
                        disabled={checkingClientId !== null}
                        onClick={() => void handleCheckClientAccess(client)}
                      >
                        {isChecking ? 'Đang kiểm tra...' : 'Kiểm tra ủy quyền'}
                      </Button>
                    </div>
                  </div>
                );
              })}

              <p className="text-[12px] text-[#9E9E9E] leading-relaxed pt-1">
                Chi tiết hồ sơ sức khỏe, mục tiêu dinh dưỡng và nhật ký bữa ăn của học viên sẽ được mở trong giai đoạn tiếp theo, tuân thủ đúng mốc thời gian bắt đầu đồng hành.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            {[
              { title: 'Mục tiêu dinh dưỡng', desc: 'Đề xuất ngưỡng năng lượng & đa lượng theo lộ trình mở rộng.' },
              { title: 'Theo dõi tiến độ', desc: 'Xem tuân thủ bữa ăn và cân nặng khi học viên bật chia sẻ.' },
              { title: 'Kế hoạch bữa ăn', desc: 'Xây dựng gợi ý thực đơn món Việt phi lâm sàng.' }
            ].map((mod) => (
              <div key={mod.title} className="rounded-[14px] border border-[#282828] bg-[#0B0B0B]/85 p-3.5 space-y-1">
                <p className="text-[13px] font-semibold text-white">{mod.title}</p>
                <p className="text-[12px] text-[#A8A8A8] leading-relaxed">{mod.desc}</p>
              </div>
            ))}
          </div>
        </BentoPanel>

        {/* Side Bento Stack: Coach Identity + Empty Notifications */}
        <div className="lg:col-span-4 space-y-5">
          <BentoPanel variant="base" className="p-5 space-y-4">
            <h2 className="text-[15px] font-semibold text-white">Hồ sơ Huấn luyện viên</h2>
            <dl className="space-y-3 text-[13px]">
              <div className="rounded-[12px] border border-[#2B2B2B] bg-[#0B0B0B]/90 p-3">
                <dt className="text-[#B0B0B0] text-[12px]">Tên hiển thị</dt>
                <dd className="mt-1 font-medium text-white truncate">{user?.displayName || '—'}</dd>
              </div>
              <div className="rounded-[12px] border border-[#2B2B2B] bg-[#0B0B0B]/90 p-3">
                <dt className="text-[#B0B0B0] text-[12px]">Email đăng nhập</dt>
                <dd className="mt-1 font-medium text-white truncate">{user?.email ?? '—'}</dd>
              </div>
              <div className="rounded-[12px] border border-[#2B2B2B] bg-[#0B0B0B]/90 p-3">
                <dt className="text-[#B0B0B0] text-[12px]">Phạm vi tư vấn</dt>
                <dd className="mt-1 font-medium text-white">Dinh dưỡng &amp; thể hình phi y khoa</dd>
              </div>
            </dl>
          </BentoPanel>

          <BentoPanel variant="base" className="p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#B0B0B0]">
                Thông báo
              </h2>
              <Badge tone="neutral">0 mới</Badge>
            </div>
            <p className="text-[13px] text-[#B0B0B0] leading-relaxed">
              Chưa có thông báo mới. Khi học viên ghi nhận bữa ăn hoặc cập nhật trạng thái đồng hành, thông báo sẽ hiển thị tại đây.
            </p>
          </BentoPanel>
        </div>
      </div>

      {/* HM-CR-004 P4: Coach Single-Use Client Referral Invitations */}
      <CoachReferralsPanel />
    </div>
  );
}
