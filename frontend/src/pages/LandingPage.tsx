import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getHomeRouteForRole, resolveUserRole } from '../api/authClient';
import { useOptionalAuth } from '../auth/AuthContext';
import { ParticleField } from '../components/motion/ParticleField';
import { PublicShell } from '../components/PublicShell';
import { CaloVietHealthOrbitSvg } from '../components/ui/HealthOrbitArt';
import { Badge, BentoPanel, PillLink, ScrollReveal } from '../components/ui/Primitives';

type ShowcaseTab = 'coach' | 'client' | 'admin';

const LANDING_NAV = [
  { href: '#khong-gian', label: 'Vai trò đồng hành' },
  { href: '#quy-trinh', label: 'Quy trình dinh dưỡng' },
  { href: '#quyen-rieng-tu', label: 'Quyền riêng tư' }
] as const;

/**
 * Public Landing Page (CDL v1.3 Candidate — Global Bento Space + CaloMotion V2.0).
 * - Uses shared PublicShell + ParticleField mounted ONLY on the public Hero.
 * - Approved P4 headline: "Hiểu cơ thể. Làm chủ dinh dưỡng."
 * - Zero preview bypass routes, zero synthetic user records, zero internal technical identifiers.
 */
export function LandingPage() {
  const auth = useOptionalAuth();
  const isAuthenticated = Boolean(auth?.user);
  const homeRoute = auth?.user ? getHomeRouteForRole(resolveUserRole(auth.user)) : '/auth?mode=register';
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('coach');

  return (
    <PublicShell navLinks={LANDING_NAV}>
      {/* Deep-Space Monochrome Hero with 3D Orbital Particle Field */}
      <section className="relative overflow-hidden cv-space-hero pt-16 pb-20 sm:pt-24 sm:pb-28">
        <ParticleField />

        <div className="relative z-10 mx-auto max-w-[1040px] px-4 sm:px-6 text-center">
          <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[var(--color-cv-gold-border)] bg-white/[0.04] px-4 py-1.5 text-[13px] font-medium text-[#F0E6CE] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-cv-gold)] shadow-[0_0_8px_rgba(214,183,122,0.85)]" aria-hidden="true" />
            <span>Quản lý dinh dưỡng cá nhân 18+ · Độc lập hoặc đồng hành cùng Huấn luyện viên</span>
          </div>

          <h1 className="mx-auto max-w-[880px] [text-wrap:balance] text-[36px] sm:text-[54px] lg:text-[64px] font-medium leading-[1.06] tracking-[-0.03em] text-white">
            Hiểu cơ thể. Làm chủ dinh dưỡng.
          </h1>

          <p className="mx-auto mt-6 max-w-[660px] text-[15px] sm:text-[17px] leading-relaxed text-[#B0B0B0]">
            CaloViet giúp người trưởng thành Việt Nam theo dõi bữa ăn chuẩn 7 chỉ số dinh dưỡng minh bạch,
            sử dụng độc lập hoặc kết nối với Huấn luyện viên chỉ khi bạn chủ động đồng ý.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <PillLink
              to={isAuthenticated ? homeRoute : '/auth?mode=register'}
              variant="primary"
              size="lg"
            >
              {isAuthenticated ? 'Vào không gian làm việc →' : 'Tạo tài khoản miễn phí (18+) →'}
            </PillLink>
            <PillLink to={isAuthenticated ? homeRoute : '/auth?mode=login'} variant="secondary" size="lg">
              {isAuthenticated ? 'Tiếp tục phiên hiện tại' : 'Đăng nhập tài khoản'}
            </PillLink>
          </div>

          <div className="mx-auto mt-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#303030] bg-[#0D0D0D]/90 px-4 py-2 text-[13px] text-[#A3A3A3] backdrop-blur-md">
            <span>Bạn được mời tham gia với vai trò Huấn luyện viên?</span>
            <Link
              to="/activate-invite"
              className="rounded-full px-2.5 py-0.5 text-white font-medium hover:bg-white/10 cv-transition"
            >
              Kích hoạt bằng mã mời →
            </Link>
          </div>

          {/* Floating Monochrome Platform Architecture Showcase */}
          <div
            id="khong-gian"
            className="mx-auto mt-14 max-w-[980px] overflow-hidden rounded-[20px] border border-[#303030] bg-[#0D0D0D] text-left text-white shadow-[var(--shadow-cv-window)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262626] bg-[#121212] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/30" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/75" aria-hidden="true" />
                <span className="ml-2 text-[12px] font-medium text-[#A3A3A3]">
                  Kiến trúc đồng hành CaloViet · Minh bạch theo vai trò
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Khám phá không gian vai trò"
                className="flex items-center gap-1 rounded-full border border-[#2B2B2B] bg-[#050505] p-1"
              >
                {(
                  [
                    { id: 'coach', label: 'Huấn luyện viên' },
                    { id: 'client', label: 'Khách hàng' },
                    { id: 'admin', label: 'Quản trị vận hành' }
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-full px-3 py-1 text-[12px] font-medium cv-transition cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-white text-[#050505]'
                        : 'text-[#A3A3A3] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#262626]">
              <div className="md:col-span-5 p-5 sm:p-6 space-y-3 bg-[#090909]">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#A3A3A3]">
                  {activeTab === 'coach'
                    ? 'Không gian Huấn luyện viên'
                    : activeTab === 'client'
                      ? 'Không gian Khách hàng (18+)'
                      : 'Cổng Quản trị vận hành'}
                </p>

                {activeTab === 'coach' && (
                  <div className="space-y-2.5 text-[13px]">
                    <div className="rounded-[12px] border border-white/20 bg-[#171717] p-3.5">
                      <p className="font-semibold text-white">Kích hoạt bằng mã mời bảo mật</p>
                      <p className="mt-1 text-[12px] text-[#A3A3A3] leading-relaxed">
                        Huấn luyện viên được Quản trị viên cấp mã kích hoạt dùng một lần có hiệu lực 24 giờ và xác nhận phạm vi tư vấn phi y khoa.
                      </p>
                    </div>
                    <div className="rounded-[12px] border border-[#262626] bg-[#111111] p-3.5">
                      <p className="font-medium text-white">Chỉ truy cập khi học viên đồng ý</p>
                      <p className="mt-1 text-[12px] text-[#A3A3A3] leading-relaxed">
                        Hồ sơ dinh dưỡng và nhật ký bữa ăn chỉ hiển thị trong khoảng thời gian khách hàng bật quyền chia sẻ dữ liệu.
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'client' && (
                  <div className="space-y-2.5 text-[13px]">
                    <div className="rounded-[12px] border border-white/20 bg-[#171717] p-3.5">
                      <p className="font-semibold text-white">Chủ động độc lập hoặc có Coach</p>
                      <p className="mt-1 text-[12px] text-[#A3A3A3] leading-relaxed">
                        Bạn có thể dùng CaloViet hoàn toàn độc lập hoặc đồng ý kết nối với tối đa một Huấn luyện viên hoạt động cùng lúc.
                      </p>
                    </div>
                    <div className="rounded-[12px] border border-[#262626] bg-[#111111] p-3.5">
                      <p className="font-medium text-white">Toàn quyền quyết định bữa ăn</p>
                      <p className="mt-1 text-[12px] text-[#A3A3A3] leading-relaxed">
                        Khách hàng luôn kiểm tra khẩu phần và xác nhận lưu bữa ăn ngay lập tức mà không cần chờ duyệt thủ công.
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'admin' && (
                  <div className="space-y-2.5 text-[13px]">
                    <div className="rounded-[12px] border border-white/20 bg-[#171717] p-3.5">
                      <p className="font-semibold text-white">Quản trị tài khoản &amp; cấp Coach</p>
                      <p className="mt-1 text-[12px] text-[#A3A3A3] leading-relaxed">
                        Tạo lời mời kích hoạt Huấn luyện viên và quản lý trạng thái hoạt động, tạm khóa phiên tức thì khi cần thiết.
                      </p>
                    </div>
                    <div className="rounded-[12px] border border-[#262626] bg-[#111111] p-3.5">
                      <p className="font-medium text-white">Ranh giới riêng tư nghiêm ngặt</p>
                      <p className="mt-1 text-[12px] text-[#A3A3A3] leading-relaxed">
                        Quản trị viên chỉ xem thông tin vận hành tài khoản — không truy cập hồ sơ sức khỏe hay nhật ký cá nhân.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="md:col-span-7 p-5 sm:p-6 space-y-5 bg-[#0D0D0D]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[12px] text-[#A3A3A3]">
                      Nguyên tắc minh bạch dữ liệu dinh dưỡng
                    </p>
                    <h2 className="mt-0.5 text-[18px] font-semibold text-white">
                      {activeTab === 'coach'
                        ? 'Theo dõi tiến độ rõ ràng, tôn trọng quyền riêng tư'
                        : activeTab === 'client'
                          ? 'Chỉ số rõ ràng — giá trị thiếu luôn hiển thị “—”'
                          : 'Tách biệt vận hành hệ thống và dữ liệu sức khỏe'}
                    </h2>
                  </div>
                  <Badge tone="brand">18+ Trưởng thành</Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    {
                      title: '7 chỉ số món Việt',
                      desc: 'Năng lượng, đạm, tinh bột, béo, đường, xơ và natri từ nguồn truy vết.'
                    },
                    {
                      title: 'Xác nhận thủ công',
                      desc: 'Mọi ước tính đều cần bạn kiểm tra khẩu phần trước khi lưu nhật ký.'
                    },
                    {
                      title: 'Thu hồi tức thì',
                      desc: 'Rút quyền chia sẻ với Coach hoặc tạm khóa tài khoản có hiệu lực ngay.'
                    }
                  ].map((item) => (
                    <div key={item.title} className="rounded-[12px] border border-[#2B2B2B] bg-[#171717] p-3.5 space-y-1.5">
                      <p className="text-[13px] font-semibold text-white">{item.title}</p>
                      <p className="text-[12px] text-[#A3A3A3] leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-[12px] border border-[#2B2B2B] bg-[#141414] p-4 space-y-2 text-[13px] text-[#A3A3A3]">
                  <p className="text-white font-medium">Trạng thái tính năng AI hiện tại</p>
                  <p>
                    • Nhận diện món ăn AI hiện ở chế độ thử nghiệm mô phỏng và luôn yêu cầu bạn xác nhận trước khi lưu.
                  </p>
                  <p>
                    • Trợ lý dinh dưỡng AI đang tạm khóa để kiểm định an toàn.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Role Value Bento Architecture */}
      <section className="mx-auto w-full max-w-[1160px] px-4 sm:px-6 py-16 sm:py-24">
        <ScrollReveal>
          <div className="max-w-2xl">
            <Badge tone="brand">Mô hình đồng hành linh hoạt</Badge>
            <h2 className="mt-4 text-[28px] sm:text-[38px] font-medium tracking-[-0.025em] text-white">
              Thiết kế chuyên biệt cho từng vai trò
            </h2>
            <p className="mt-3 text-[15px] text-[#A3A3A3] leading-relaxed">
              Khách hàng gọn nhẹ trên di động, Huấn luyện viên mạch lạc trên máy tính, Quản trị viên
              vận hành tách biệt hoàn toàn với dữ liệu sức khỏe cá nhân.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
            <BentoPanel variant="elevated" orbital="corner" interactive className="p-6">
              <div className="flex flex-col justify-between h-full space-y-6">
                <div className="space-y-3">
                  <Badge tone="success">Khách hàng (18+)</Badge>
                  <h3 className="text-[19px] font-semibold text-white">
                    Chủ động bữa ăn &amp; quyền dữ liệu
                  </h3>
                  <p className="text-[14px] text-[#A3A3A3] leading-relaxed">
                    Tự đăng ký tài khoản, sử dụng độc lập hoặc đồng ý kết nối với Huấn luyện viên. Luôn
                    kiểm tra khẩu phần trước khi lưu và chủ động quản lý quyền chia sẻ.
                  </p>
                </div>
                <Link to="/auth?mode=register" className="text-[14px] font-medium text-white hover:underline">
                  Đăng ký tài khoản khách hàng →
                </Link>
              </div>
            </BentoPanel>

            <BentoPanel variant="elevated" orbital="corner" interactive className="p-6">
              <div className="flex flex-col justify-between h-full space-y-6">
                <div className="space-y-3">
                  <Badge tone="brand">Huấn luyện viên</Badge>
                  <h3 className="text-[19px] font-semibold text-white">
                    Đồng hành khoa học, minh bạch phạm vi
                  </h3>
                  <p className="text-[14px] text-[#A3A3A3] leading-relaxed">
                    Kích hoạt bằng mã mời do Quản trị viên cấp, xác nhận phạm vi tư vấn dinh dưỡng/thể
                    hình phi y khoa và chỉ theo dõi học viên đã cấp quyền đồng ý.
                  </p>
                </div>
                <Link to="/activate-invite" className="text-[14px] font-medium text-white hover:underline">
                  Kích hoạt tài khoản Huấn luyện viên →
                </Link>
              </div>
            </BentoPanel>

            <BentoPanel variant="elevated" orbital="corner" interactive className="p-6">
              <div className="flex flex-col justify-between h-full space-y-6">
                <div className="space-y-3">
                  <Badge tone="neutral">Quản trị vận hành</Badge>
                  <h3 className="text-[19px] font-semibold text-white">
                    Điều phối tài khoản an toàn
                  </h3>
                  <p className="text-[14px] text-[#A3A3A3] leading-relaxed">
                    Cấp lời mời Huấn luyện viên dùng một lần, theo dõi trạng thái tài khoản vận hành và
                    đảm bảo phân tách nghiêm ngặt khỏi dữ liệu sức khỏe cá nhân.
                  </p>
                </div>
                <Link to="/auth?mode=login" className="text-[14px] font-medium text-white hover:underline">
                  Đăng nhập cổng quản trị →
                </Link>
              </div>
            </BentoPanel>
          </div>
        </ScrollReveal>
      </section>

      {/* 4-Step Transparent Nutrition Workflow */}
      <section id="quy-trinh" className="border-y border-[#242424] cv-space-workspace py-16 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <ScrollReveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <Badge tone="warning">Luôn có chế độ nhập thủ công</Badge>
                <h2 className="mt-4 text-[28px] sm:text-[36px] font-medium tracking-[-0.025em] text-white">
                  Quy trình ghi bữa ăn minh bạch, không tự động lưu ẩn
                </h2>
              </div>
              <p className="text-[13px] text-[#A3A3A3] max-w-sm">
                Giá trị dinh dưỡng chưa có dữ liệu luôn giữ trạng thái chưa xác minh (“—”), không tự động điền 0.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  step: '01',
                  title: 'Tra cứu món ăn Việt',
                  desc: 'Tìm kiếm món ăn hoặc nguyên liệu thủ công, hoặc trải nghiệm bản nháp nhận diện mô phỏng khi cần.'
                },
                {
                  step: '02',
                  title: 'Kiểm tra & chỉnh khẩu phần',
                  desc: 'Ước tính hỗ trợ chỉ mang tính gợi ý; bạn luôn xem lại và điều chỉnh khẩu phần thực tế.'
                },
                {
                  step: '03',
                  title: 'Xác nhận lưu ngay lập tức',
                  desc: 'Bữa ăn được lưu ngay sau khi bạn xác nhận, giữ cố định chỉ số dinh dưỡng tại thời điểm ghi.'
                },
                {
                  step: '04',
                  title: 'Theo dõi tổng quan hằng ngày',
                  desc: 'Xem tiến độ trong ngày rõ ràng và đồng bộ với Huấn luyện viên nếu bạn đang bật chia sẻ.'
                }
              ].map((item) => (
                <BentoPanel key={item.step} variant="base" interactive className="p-5">
                  <div className="space-y-2.5">
                    <span className="cv-tabular text-[12px] font-semibold tracking-wider text-white/60">
                      BƯỚC {item.step}
                    </span>
                    <h3 className="text-[16px] font-semibold text-white">{item.title}</h3>
                    <p className="text-[13px] leading-relaxed text-[#A3A3A3]">{item.desc}</p>
                  </div>
                </BentoPanel>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Privacy & Non-Clinical Trust Strip with Signature CaloViet Health Orbit */}
      <section id="quyen-rieng-tu" className="mx-auto w-full max-w-[1160px] px-4 sm:px-6 py-16 sm:py-20">
        <ScrollReveal>
          <BentoPanel variant="hero" className="p-6 sm:p-8 lg:p-9">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-4 flex items-center justify-center">
                <CaloVietHealthOrbitSvg variant="compact" className="w-[220px] sm:w-[260px] max-w-full h-auto" />
              </div>
              <div className="lg:col-span-8 space-y-3">
                <Badge tone="brand">Quyền riêng tư theo thiết kế · Dành cho người 18+</Badge>
                <h2 className="font-editorial text-[24px] sm:text-[28px] font-semibold text-white">
                  Chia sẻ dữ liệu sức khỏe chỉ khi có sự đồng ý tường minh
                </h2>
                <p className="text-[14px] text-[#B0B0B0] leading-relaxed">
                  CaloViet dành cho người trưởng thành từ đủ 18 tuổi, không chẩn đoán bệnh, không kê
                  đơn và không thay thế bác sĩ. Bạn có toàn quyền kiểm soát các đồng ý dữ liệu và rút
                  quyền chia sẻ với Huấn luyện viên bất kỳ lúc nào.
                </p>
                <div className="pt-2 flex flex-wrap gap-2.5">
                  <PillLink to="/auth?mode=register" variant="primary" size="md">
                    Đăng ký (18+) →
                  </PillLink>
                  <PillLink to="/auth?mode=login" variant="secondary" size="md">
                    Đăng nhập
                  </PillLink>
                </div>
              </div>
            </div>
          </BentoPanel>
        </ScrollReveal>
      </section>
    </PublicShell>
  );
}
