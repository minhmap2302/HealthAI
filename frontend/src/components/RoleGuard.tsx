import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { getHomeRouteForRole, resolveUserRole, type UserRole } from '../api/authClient';
import { useOptionalAuth } from '../auth/AuthContext';
import { LoadingPanel } from './ui/Primitives';

interface RoleGuardProps {
  allowedRoles: UserRole[];
  children: ReactNode;
  /**
   * Allows standalone G0 bootstrap smoke tests that mount <AppRoutes /> without <AuthProvider>
   * to verify the client dashboard shell without weakening real-app route protection.
   */
  allowLegacyUnwrapped?: boolean;
}

export function RoleGuard({
  allowedRoles,
  children,
  allowLegacyUnwrapped = false
}: RoleGuardProps) {
  const auth = useOptionalAuth();
  const location = useLocation();

  if (!auth) {
    if (allowLegacyUnwrapped) {
      return <>{children}</>;
    }
    return <Navigate to="/auth?mode=login" replace state={{ from: location.pathname }} />;
  }

  if (auth.isRestoring) {
    return (
      <div className="min-h-screen cv-space-workspace text-white flex items-center justify-center p-6">
        <LoadingPanel
          title="Đang khôi phục phiên đăng nhập..."
          description="Hệ thống đang xác thực quyền truy cập tài khoản của bạn."
        />
      </div>
    );
  }

  if (!auth.user) {
    return (
      <Navigate
        to="/auth?mode=login"
        replace
        state={{
          from: location.pathname,
          notice:
            auth.sessionNotice ?? 'Vui lòng đăng nhập để truy cập khu vực làm việc của bạn.'
        }}
      />
    );
  }

  const currentRole = resolveUserRole(auth.user);
  if (!allowedRoles.includes(currentRole)) {
    return (
      <Navigate
        to={getHomeRouteForRole(currentRole)}
        replace
        state={{
          accessNotice:
            'Khu vực bạn vừa chọn không thuộc phạm vi vai trò tài khoản hiện tại. Hệ thống đã chuyển bạn về trang làm việc phù hợp.'
        }}
      />
    );
  }

  return <>{children}</>;
}
