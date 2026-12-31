import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  fetchClientAssignments,
  type ClientAssignmentsResponse
} from '../api/assignmentClient';
import { fetchBackendHealth, type HealthStatusResponse } from '../api/healthClient';
import { useOptionalAuth } from '../auth/AuthContext';
import { ClientApplicationStatusCard } from '../components/ClientApplicationStatusCard';
import { ClientCoachConnectionSection } from '../components/ClientCoachConnectionSection';
import {
  Badge,
  BentoPanel,
  BentoSectionHeader,
  CalorieRingSvg,
  EmptyState,
  MacroProgressBar,
  PillLink,
  StateBanner
} from '../components/ui/Primitives';

/**
 * Evolved Client Personal Health Space (CDL V1.2 — Bento Space).
 * - Asymmetric Bento Grid prioritizing Daily Nutrition Overview + Meal Logging entry point.
 * - Zero fabricated health metrics, zero fake targets, missing values render "—".
 * - Zero internal technical identifiers in end-user copy.
 * - Preserves standalone G0 bootstrap health probe contract for App.test.tsx.
 */
export function DashboardPlaceholder() {
  const auth = useOptionalAuth();
  const [health, setHealth] = useState<HealthStatusResponse | null>(null);
  const [healthError, setHealthError] = useState<boolean>(false);
  const [assignmentSummary, setAssignmentSummary] = useState<ClientAssignmentsResponse | null>(null);

  useEffect(() => {
    let active = true;
    fetchBackendHealth()
      .then((res) => {
        if (!active) return;
        setHealth(res);
        setHealthError(false);
      })
      .catch(() => {
        if (!active) return;
        setHealthError(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const token = auth?.accessToken;
    if (!token || auth?.role !== 'CLIENT') {
      return;
    }
    let active = true;
    fetchClientAssignments(token)
      .then((res) => {
        if (!active) return;
        setAssignmentSummary(res);
      })
      .catch(() => {
        // Fallback silently to user.clientBusinessState without disrupting dashboard
      });
    return () => {
      active = false;
    };
  }, [auth?.accessToken, auth?.role]);

  const isLegacyUnwrappedMount = auth === null;
  const isAdult = auth?.eligibility.ageBand === 'ADULT_18_PLUS' || auth?.user?.ageConfirmed18Plus;
  const pendingCount = assignmentSummary?.pendingAssignments.length ?? 0;
  const isAssignedCoach =
    assignmentSummary !== null
      ? assignmentSummary.clientBusinessState === 'CLIENT_ASSIGNED' &&
        assignmentSummary.activeAssignment !== null
      : auth?.user?.clientBusinessState === 'CLIENT_ASSIGNED';
  const consentGranted = Boolean(assignmentSummary?.activeAssignment?.dataSharingConsentGranted);

  return (
    <div className="space-y-6">
      <BentoSectionHeader
        eyebrow="Không gian Sức khỏe Cá nhân (18+)"
        title="Tổng quan sức khỏe"
        description="Hiểu cơ thể, làm chủ dinh dưỡng mỗi ngày. Mọi chỉ số chỉ tính từ bữa ăn bạn chủ động xác nhận; giá trị chưa có dữ liệu luôn hiển thị “—”."
        actions={
          <>
            <Badge tone={auth?.user && isAdult ? 'success' : 'brand'}>
              {auth?.user && isAdult ? 'Đã xác nhận trưởng thành (18+)' : 'Dành cho người từ 18 tuổi'}
            </Badge>
            <Badge tone="neutral">
              {isAssignedCoach ? 'Đang đồng hành cùng Huấn luyện viên' : 'Chế độ Độc lập'}
            </Badge>
            {health && !isLegacyUnwrappedMount && (
              <Badge tone="success">Máy chủ dịch vụ sẵn sàng</Badge>
            )}
            {health && isLegacyUnwrappedMount && (
              <Badge tone="neutral">
                {health.service} ({health.status}) · {health.aiMode} · F09: {health.f09Status}
              </Badge>
            )}
          </>
        }
      />

      {healthError && (
        <StateBanner
          kind="error"
          title="Không thể kết nối Backend"
          message="Không thể kết nối máy chủ dịch vụ — vui lòng kiểm tra lại kết nối. Chế độ nhập liệu thủ công sẽ sẵn sàng khi kết nối ổn định."
        />
      )}

      {/* Asymmetric Bento Space Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Primary Large Bento Panel: Daily Nutrition Overview */}
        <BentoPanel variant="elevated" orbital="corner" className="lg:col-span-7 p-6 sm:p-7">
          <div className="flex flex-col justify-between h-full space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-cv-gold)]">
                  Nhịp dinh dưỡng trong ngày
                </p>
                <h2 className="text-[19px] font-semibold text-white">Tổng hợp dinh dưỡng hôm nay</h2>
                <p className="text-[13px] text-[#B0B0B0]">
                  Chưa có bữa ăn nào được xác nhận hôm nay. Giá trị chưa có dữ liệu giữ nguyên “—”.
                </p>
              </div>
              <Badge tone="neutral">Chưa có dữ liệu</Badge>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5 flex flex-col items-center justify-center rounded-[16px] border border-[#262626] bg-[#0A0A0A]/80 p-4">
                <CalorieRingSvg actualKcal={null} targetKcal={null} size={156} />
              </div>
              <div className="sm:col-span-7 space-y-4">
                <MacroProgressBar label="Chất đạm (Protein)" actualG={null} targetG={null} barColor="bg-white" />
                <MacroProgressBar label="Tinh bột (Carb)" actualG={null} targetG={null} barColor="bg-[#BDBDBD]" />
                <MacroProgressBar label="Chất béo (Fat)" actualG={null} targetG={null} barColor="bg-[#D6B77A]" />
                <p className="pt-1 text-[12px] text-[#9E9E9E]">
                  Không tự động điền 0 cho chỉ số thiếu; không hiển thị mục tiêu giả lập khi bạn chưa thiết lập.
                </p>
              </div>
            </div>
          </div>
        </BentoPanel>

        {/* Focal Hero Bento Panel: Meal Logging Entry Point */}
        <BentoPanel variant="hero" orbital="arc" interactive className="lg:col-span-5 p-6 sm:p-7">
          <div className="flex flex-col justify-between h-full space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A3A3A3]">
                Ghi nhận bữa ăn
              </span>
              <Badge tone="warning">Chế độ thử nghiệm mô phỏng</Badge>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-editorial text-[24px] leading-snug font-semibold text-white">
                Tra cứu món Việt &amp; Nhập thủ công
              </h2>
              <p className="text-[13.5px] text-[#B3B3B3] leading-relaxed">
                Nhận diện món ăn AI hiện ở chế độ thử nghiệm mô phỏng và luôn yêu cầu bạn kiểm tra,
                xác nhận khẩu phần trước khi lưu. Bạn toàn quyền lưu bữa ăn ngay lập tức.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <PillLink to="/log" variant="primary" size="md">
                Mở ghi bữa ăn →
              </PillLink>
              <Link
                to="/scan"
                className="min-h-[42px] rounded-full border border-[#3C3C3C] bg-[#141414]/80 px-4 text-[13px] font-medium text-white inline-flex items-center hover:bg-white/10 cv-transition"
              >
                Trạng thái quét ảnh
              </Link>
            </div>
          </div>
        </BentoPanel>

        {/* Secondary Bento Row: Profile/Targets & Weight Trends, Coach Connection, AI Assistant Availability */}
        <BentoPanel variant="base" interactive className="lg:col-span-4 p-5 sm:p-6">
          <div className="flex flex-col justify-between h-full space-y-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <Badge tone="neutral">Hồ sơ &amp; Cân nặng</Badge>
                <span className="text-[11px] text-[#9E9E9E]">Sắp mở rộng</span>
              </div>
              <h3 className="text-[16px] font-semibold text-white">Hồ sơ sức khỏe &amp; xu hướng cân nặng</h3>
              <p className="text-[13px] text-[#B0B0B0] leading-relaxed">
                Thiết lập chiều cao, cân nặng, mức vận động, mục tiêu năng lượng và theo dõi cân nặng cá nhân trong giai đoạn tiếp theo.
              </p>
            </div>
            <Link to="/profile" className="text-[13px] font-medium text-white hover:text-[var(--color-cv-gold)] inline-flex items-center gap-1 cv-transition">
              Xem hồ sơ &amp; quyền riêng tư →
            </Link>
          </div>
        </BentoPanel>

        <BentoPanel variant="base" interactive className="lg:col-span-4 p-5 sm:p-6">
          <div className="flex flex-col justify-between h-full space-y-4">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={pendingCount > 0 ? 'warning' : 'success'}>
                  {pendingCount > 0
                    ? `${pendingCount} đề xuất chờ xác nhận`
                    : isAssignedCoach
                      ? 'Đang có Huấn luyện viên'
                      : 'Độc lập hoàn toàn'}
                </Badge>
                {isAssignedCoach && assignmentSummary?.activeAssignment && (
                  <Badge tone={consentGranted ? 'success' : 'neutral'}>
                    {consentGranted ? 'Đang chia sẻ dữ liệu' : 'Chưa bật chia sẻ'}
                  </Badge>
                )}
              </div>
              <h3 className="text-[16px] font-semibold text-white">Kết nối Huấn luyện viên</h3>
              <p className="text-[13px] text-[#B0B0B0] leading-relaxed">
                {pendingCount > 0
                  ? `Bạn có ${pendingCount} đề xuất phân công Huấn luyện viên đang chờ xem xét. Bạn toàn quyền chấp nhận hoặc từ chối.`
                  : isAssignedCoach
                    ? consentGranted
                      ? 'Bạn đang đồng hành cùng Huấn luyện viên và có toàn quyền thu hồi chia sẻ dữ liệu bất kỳ lúc nào.'
                      : 'Bạn đang đồng hành cùng Huấn luyện viên. Quyền chia sẻ dữ liệu hiện đang tắt và chỉ bật khi bạn chủ động đồng ý.'
                    : 'Bạn đang sử dụng ở chế độ Độc lập. Việc chia sẻ dữ liệu với Huấn luyện viên chỉ diễn ra khi bạn chủ động đồng ý.'}
              </p>
            </div>
            <div className="space-y-2">
              <Link
                to="/profile"
                className="text-[13px] font-medium text-white hover:text-[var(--color-cv-gold)] inline-flex items-center gap-1 cv-transition"
              >
                Quản lý kết nối &amp; chia sẻ dữ liệu →
              </Link>
              <p className="text-[12px] text-[#9E9E9E]">
                CaloViet không chẩn đoán bệnh hay thay thế bác sĩ.
              </p>
            </div>
          </div>
        </BentoPanel>

        <BentoPanel variant="base" className="lg:col-span-4 p-5 sm:p-6">
          <div className="flex flex-col justify-between h-full space-y-4">
            <div className="space-y-2.5">
              <Badge tone="locked">Tạm khóa kiểm định</Badge>
              <h3 className="text-[16px] font-semibold text-white">Trợ lý dinh dưỡng AI</h3>
              <p className="text-[13px] text-[#B0B0B0] leading-relaxed">
                Trợ lý dinh dưỡng AI đang tạm khóa để kiểm định an toàn và chưa mở sử dụng công khai.
              </p>
            </div>
            <p className="text-[12px] text-[#9E9E9E]">
              Ưu tiên độ chính xác và an toàn dữ liệu sức khỏe.
            </p>
          </div>
        </BentoPanel>
      </div>

      <ClientApplicationStatusCard compact />
    </div>
  );
}

export function FoodLogPlaceholder() {
  return (
    <div className="space-y-6">
      <BentoSectionHeader
        eyebrow="Ghi nhận dinh dưỡng"
        title="Ghi nhận bữa ăn thủ công"
        description="Tra cứu món ăn Việt chuẩn 7 chỉ số dinh dưỡng và xác nhận khẩu phần trước khi lưu nhật ký."
        actions={<PillLink to="/dashboard" variant="secondary" size="sm">← Tổng quan</PillLink>}
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <BentoPanel variant="elevated" orbital="corner" className="lg:col-span-8 p-6">
          <EmptyState
            title="Từ điển món Việt sẽ sớm mở kết nối"
            description="Mỗi bữa ăn bạn xác nhận sẽ lưu bản chụp dinh dưỡng cố định ngay lập tức mà không cần chờ duyệt. Giá trị chưa có dữ liệu luôn hiển thị “—”."
          />
        </BentoPanel>
        <BentoPanel variant="base" className="lg:col-span-4 p-5 sm:p-6 space-y-3">
          <Badge tone="neutral">Nguyên tắc ghi nhận</Badge>
          <h2 className="text-[15px] font-semibold text-white">Xác nhận bởi chính bạn</h2>
          <p className="text-[13px] text-[#A3A3A3] leading-relaxed">
            Bữa ăn chỉ được lưu khi bạn chủ động xác nhận khẩu phần. Số liệu dinh dưỡng lưu tại thời điểm ghi được bảo toàn nguyên vẹn.
          </p>
        </BentoPanel>
      </div>
    </div>
  );
}

export function FoodScanPlaceholder() {
  return (
    <div className="space-y-6">
      <BentoSectionHeader
        eyebrow="Hỗ trợ nhận diện"
        title="Quét ảnh món ăn AI"
        description="Công cụ hỗ trợ gợi ý món ăn từ hình ảnh với bước kiểm tra và xác nhận khẩu phần bắt buộc."
        actions={<Badge tone="locked">Chế độ thử nghiệm mô phỏng</Badge>}
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <BentoPanel variant="hero" orbital="arc" className="lg:col-span-8 p-6 space-y-4">
          <StateBanner
            kind="restricted"
            title="Nhận diện món ăn AI hiện ở chế độ thử nghiệm mô phỏng"
            message="Nhận diện món ăn AI hiện ở chế độ thử nghiệm mô phỏng và luôn yêu cầu bạn xác nhận trước khi lưu. Tính năng nhập thủ công luôn sẵn sàng làm phương án thay thế."
            action={<PillLink to="/log" variant="primary" size="sm">Chuyển sang ghi tay →</PillLink>}
          />
        </BentoPanel>
        <BentoPanel variant="base" className="lg:col-span-4 p-5 sm:p-6 space-y-3">
          <Badge tone="brand">Quyền riêng tư ảnh</Badge>
          <h2 className="text-[15px] font-semibold text-white">Tùy chọn đồng ý tách biệt</h2>
          <p className="text-[13px] text-[#A3A3A3] leading-relaxed">
            Quyền gửi ảnh cho nhận diện AI luôn tắt mặc định khi đăng ký và có thể thay đổi độc lập với dịch vụ cốt lõi.
          </p>
        </BentoPanel>
      </div>
    </div>
  );
}

export function DiaryPlaceholder() {
  return (
    <div className="space-y-6">
      <BentoSectionHeader
        eyebrow="Lịch sử bữa ăn"
        title="Nhật ký dinh dưỡng"
        description="Theo dõi các bữa ăn đã xác nhận theo từng ngày trong múi giờ cá nhân."
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <BentoPanel variant="elevated" orbital="corner" className="lg:col-span-8 p-6">
          <EmptyState
            title="Chưa có bữa ăn nào được xác nhận"
            description="Khi bạn lưu bữa ăn, lịch sử sẽ hiển thị theo ngày và bảo toàn nguyên vẹn số liệu dinh dưỡng tại thời điểm bạn ghi nhận."
            action={<PillLink to="/log" variant="primary" size="sm">Ghi bữa ăn đầu tiên →</PillLink>}
          />
        </BentoPanel>
        <BentoPanel variant="base" className="lg:col-span-4 p-5 sm:p-6 space-y-3">
          <Badge tone="neutral">Bản chụp bất biến</Badge>
          <h2 className="text-[15px] font-semibold text-white">Không làm sai lệch lịch sử</h2>
          <p className="text-[13px] text-[#A3A3A3] leading-relaxed">
            Cập nhật từ điển món ăn hoặc mục tiêu mới trong tương lai sẽ không làm thay đổi số liệu lịch sử của các ngày trước.
          </p>
        </BentoPanel>
      </div>
    </div>
  );
}

export function ProfilePlaceholder() {
  const auth = useOptionalAuth();

  return (
    <div className="space-y-6">
      <BentoSectionHeader
        eyebrow="Tài khoản & Quyền riêng tư"
        title="Hồ sơ sức khỏe (18+) & Quyền riêng tư"
        description="Quản lý thông tin tài khoản, đồng ý xử lý dữ liệu và cài đặt chia sẻ với Huấn luyện viên."
      />

      {auth?.user && (
        <BentoPanel variant="elevated" orbital="corner" className="p-6 space-y-4">
          <h2 className="text-[16px] font-semibold text-white">Thông tin tài khoản hiện tại</h2>
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-[13px]">
            <div className="rounded-[12px] border border-[#2B2B2B] bg-[#0D0D0D]/90 p-3.5">
              <dt className="text-[#A3A3A3]">Tên hiển thị</dt>
              <dd className="mt-1 font-medium text-white">{auth.user.displayName || '—'}</dd>
            </div>
            <div className="rounded-[12px] border border-[#2B2B2B] bg-[#0D0D0D]/90 p-3.5">
              <dt className="text-[#A3A3A3]">Email</dt>
              <dd className="mt-1 font-medium text-white truncate">{auth.user.email}</dd>
            </div>
            <div className="rounded-[12px] border border-[#2B2B2B] bg-[#0D0D0D]/90 p-3.5">
              <dt className="text-[#A3A3A3]">Điều kiện độ tuổi</dt>
              <dd className="mt-1 font-medium text-white">
                {auth.user.ageConfirmed18Plus ? 'Người trưởng thành (18+)' : 'Chưa xác nhận'}
              </dd>
            </div>
          </dl>
        </BentoPanel>
      )}

      <ClientCoachConnectionSection />

      <ClientApplicationStatusCard />

      <EmptyState
        title="Hồ sơ chỉ số cơ thể & mục tiêu dinh dưỡng đang hoàn thiện"
        description="Thiết lập chiều cao, cân nặng, mức vận động, ước tính chỉ số dinh dưỡng phi lâm sàng cùng xuất/xóa dữ liệu cá nhân sẽ mở trong giai đoạn tiếp theo."
      />
    </div>
  );
}
