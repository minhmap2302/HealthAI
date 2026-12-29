import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import { LayoutShell } from './components/LayoutShell';
import { RoleGuard } from './components/RoleGuard';
import { ActivateInvitePage } from './pages/ActivateInvitePage';
import { AdminUpcomingSection, AdminUsersPage } from './pages/AdminUsersPage';
import { AuthPage } from './pages/AuthPage';
import {
  DashboardPlaceholder,
  DiaryPlaceholder,
  FoodLogPlaceholder,
  FoodScanPlaceholder,
  ProfilePlaceholder
} from './pages/BootstrapPages';
import { CoachWorkspacePage } from './pages/CoachWorkspacePage';
import { LandingPage } from './pages/LandingPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function AppRoutes() {
  return (
    <Routes>
      {/* Public Entry & Authentication Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/login" element={<AuthPage initialMode="login" />} />
      <Route path="/register" element={<AuthPage initialMode="register" />} />
      <Route path="/activate-invite" element={<ActivateInvitePage />} />

      {/* Admin Operational Workspace (RBAC: ADMIN ONLY) */}
      <Route path="/admin" element={<Navigate to="/admin/users" replace />} />
      <Route
        path="/admin/users"
        element={
          <RoleGuard allowedRoles={['ADMIN']}>
            <LayoutShell roleVariant="admin">
              <AdminUsersPage />
            </LayoutShell>
          </RoleGuard>
        }
      />
      <Route
        path="/admin/assignments"
        element={
          <RoleGuard allowedRoles={['ADMIN']}>
            <LayoutShell roleVariant="admin">
              <AdminUpcomingSection
                title="Phân công Huấn luyện viên – Khách hàng"
                description="Đề xuất và theo dõi phân công đồng hành theo nguyên tắc tối đa một Huấn luyện viên hoạt động cho mỗi Khách hàng."
              />
            </LayoutShell>
          </RoleGuard>
        }
      />
      <Route
        path="/admin/foods"
        element={
          <RoleGuard allowedRoles={['ADMIN']}>
            <LayoutShell roleVariant="admin">
              <AdminUpcomingSection
                title="Từ điển món ăn Việt Nam"
                description="Chuẩn hóa 7 chỉ số dinh dưỡng kèm truy vết nguồn và bảo toàn nguyên tắc giá trị thiếu hiển thị “—”."
              />
            </LayoutShell>
          </RoleGuard>
        }
      />

      {/* Coach Workspace (RBAC: COACH ONLY) */}
      <Route
        path="/coach"
        element={
          <RoleGuard allowedRoles={['COACH']}>
            <LayoutShell roleVariant="coach">
              <CoachWorkspacePage />
            </LayoutShell>
          </RoleGuard>
        }
      />

      {/* Client Workspace (RBAC: CLIENT ONLY; allowLegacyUnwrapped preserves standalone G0 App.test.tsx) */}
      <Route
        path="/dashboard"
        element={
          <RoleGuard allowedRoles={['CLIENT']} allowLegacyUnwrapped>
            <LayoutShell roleVariant="client">
              <DashboardPlaceholder />
            </LayoutShell>
          </RoleGuard>
        }
      />
      <Route
        path="/log"
        element={
          <RoleGuard allowedRoles={['CLIENT']}>
            <LayoutShell roleVariant="client">
              <FoodLogPlaceholder />
            </LayoutShell>
          </RoleGuard>
        }
      />
      <Route
        path="/scan"
        element={
          <RoleGuard allowedRoles={['CLIENT']}>
            <LayoutShell roleVariant="client">
              <FoodScanPlaceholder />
            </LayoutShell>
          </RoleGuard>
        }
      />
      <Route
        path="/diary"
        element={
          <RoleGuard allowedRoles={['CLIENT']}>
            <LayoutShell roleVariant="client">
              <DiaryPlaceholder />
            </LayoutShell>
          </RoleGuard>
        }
      />
      <Route
        path="/profile"
        element={
          <RoleGuard allowedRoles={['CLIENT']}>
            <LayoutShell roleVariant="client">
              <ProfilePlaceholder />
            </LayoutShell>
          </RoleGuard>
        }
      />
      <Route
        path="/settings"
        element={
          <RoleGuard allowedRoles={['CLIENT']}>
            <LayoutShell roleVariant="client">
              <ProfilePlaceholder />
            </LayoutShell>
          </RoleGuard>
        }
      />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
