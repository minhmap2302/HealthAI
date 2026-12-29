import { getHomeRouteForRole, resolveUserRole } from '../api/authClient';
import { useOptionalAuth } from '../auth/AuthContext';
import { PublicShell } from '../components/PublicShell';
import { CaloVietHealthOrbitSvg } from '../components/ui/HealthOrbitArt';
import { Badge, BentoPanel, PillLink } from '../components/ui/Primitives';

/**
 * Global Health Bento Space Not-Found Page (* — CDL v1.3).
 * Uses shared PublicShell + compact CaloVietHealthOrbitSvg so unknown routes
 * maintain CaloViet's unified brand identity and provide an immediate return path.
 */
export function NotFoundPage() {
  const auth = useOptionalAuth();
  const homeRoute = auth?.user ? getHomeRouteForRole(resolveUserRole(auth.user)) : '/';

  return (
    <PublicShell>
      <main className="flex-1 cv-space-workspace flex items-center justify-center px-4 py-16">
        <BentoPanel variant="elevated" className="w-full max-w-lg p-7 sm:p-9 text-center">
          <div className="space-y-5">
            <div className="flex justify-center">
              <CaloVietHealthOrbitSvg variant="compact" className="w-40 h-auto opacity-95" />
            </div>
            <div className="flex justify-center">
              <Badge tone="brand">404 · Không tìm thấy trang</Badge>
            </div>
            <h1 className="font-editorial text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em] text-white">
              Đường dẫn này không tồn tại trên CaloViet
            </h1>
            <p className="text-[14px] text-[#B0B0B0] leading-relaxed">
              Trang bạn đang tìm kiếm có thể đã thay đổi địa chỉ hoặc chưa được mở trong phiên bản
              hiện tại. Hãy quay về trang chính để tiếp tục.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <PillLink to={homeRoute} variant="primary" size="md">
                {auth?.user ? 'Về không gian làm việc →' : 'Về trang chủ →'}
              </PillLink>
              <PillLink to="/auth?mode=login" variant="secondary" size="md">
                Đăng nhập tài khoản
              </PillLink>
            </div>
          </div>
        </BentoPanel>
      </main>
    </PublicShell>
  );
}
