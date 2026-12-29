import { useCallback, useEffect, useState } from 'react';
import {
  ApiProblemError,
  fetchCurrentUser,
  isSessionRevokedError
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
  RoleBadge
} from '../components/ui/Primitives';

/**
 * Evolved Coach Coaching Space (/coach — CDL V1.2 Bento Space).
 * - Coherent Monochrome Bento Space language inside the shared fixed-sidebar LayoutShell.
 * - Preserves live GET /api/v1/auth/me verification & immediate suspension revocation.
 * - Zero fabricated clients, metrics, or notifications; honest empty states for upcoming assignments.
 */
export function CoachWorkspacePage() {
  const { user, accessToken, handleSessionRevoked } = useAuth();
  const [verifying, setVerifying] = useState(false);
  const [sessionState, setSessionState] = useState<'idle' | 'verified' | 'offline'>('idle');

  const verifyLiveSession = useCallback(async () => {
    if (!accessToken) return;
    setVerifying(true);
    try {
      await fetchCurrentUser(accessToken);
      setSessionState('verified');
    } catch (err) {
      if (isSessionRevokedError(err)) {
        handleSessionRevoked(
          err instanceof ApiProblemError
            ? err.messageVi
            : 'Phiên đăng nhập không còn hiệu lực hoặc tài khoản đã bị tạm khóa.'
        );
        return;
      }
      setSessionState('offline');
    } finally {
      setVerifying(false);
    }
  }, [accessToken, handleSessionRevoked]);

  useEffect(() => {
    void verifyLiveSession();
  }, [verifyLiveSession]);

  return (
    <div className="space-y-6">
      <BentoSectionHeader
        eyebrow="Không gian Huấn luyện viên"
        title={
          user?.displayName
            ? `Xin chào, ${user.displayName}`
            : 'Không gian làm việc Huấn luyện viên'
        }
        description="Theo dõi mục tiêu dinh dưỡng và nhật ký bữa ăn của học viên trong phạm vi đồng ý chia sẻ dữ liệu minh bạch."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <RoleBadge role="COACH" />
            {user && <AccountStatusBadge status={user.accountStatus} />}
            {sessionState === 'verified' && <Badge tone="success">Phiên xác thực hợp lệ</Badge>}
            <Button
              variant="secondary"
              size="sm"
              disabled={verifying}
              onClick={() => void verifyLiveSession()}
            >
              {verifying ? 'Đang kiểm tra...' : 'Làm mới phiên'}
            </Button>
          </div>
        }
      />

      {/* Honest Bento Operational Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <BentoMetricCard
          label="Học viên được phân công"
          value="0"
          meta="Tính năng phân công sẽ mở trong giai đoạn tiếp theo"
          scopeTag="Hiện tại"
          accentTone="neutral"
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
        {/* Primary Large Bento Panel: Honest Empty Client Management & Upcoming Modules */}
        <BentoPanel variant="elevated" className="lg:col-span-8 p-6 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-cv-gold)]">
                Danh sách học viên đồng hành
              </p>
              <h2 className="mt-0.5 text-[18px] font-semibold text-white">
                Quản lý học viên được phân công
              </h2>
            </div>
            <Badge tone="neutral">0 học viên</Badge>
          </div>

          <EmptyState
            title="Chưa có học viên nào được phân công"
            description="Tính năng phân công và theo dõi chi tiết học viên sẽ mở trong giai đoạn tiếp theo. Hồ sơ sức khỏe và nhật ký của học viên chỉ hiển thị sau khi học viên chủ động chấp nhận phân công và bật quyền chia sẻ dữ liệu."
          />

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
    </div>
  );
}
