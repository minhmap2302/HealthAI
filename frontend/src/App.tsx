import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import { LayoutShell } from './components/LayoutShell';
import { AuthPage } from './pages/AuthPage';
import { DashboardPlaceholder, ModulePlaceholder } from './pages/BootstrapPages';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<LayoutShell />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPlaceholder />} />
        <Route path="/login" element={<AuthPage initialMode="login" />} />
        <Route path="/register" element={<AuthPage initialMode="register" />} />
        <Route
          path="/profile"
          element={<ModulePlaceholder code="F02 / F03" title="Hồ sơ sức khỏe & Chỉ số BMI/BMR/TDEE" description="Thu thập chỉ số cơ bản tối thiểu và ước tính BMI/BMR/TDEE kèm miễn trừ y tế phi lâm sàng." />}
        />
        <Route
          path="/log"
          element={<ModulePlaceholder code="F04 / F05" title="Ghi bữa ăn (Thủ công & Dual-Mode Quét ảnh)" description="Tra cứu món Việt và xác nhận khẩu phần Quick Scan / Detailed Scan. Quét ảnh AI thực tế đang bị khóa chờ Batch 02 POC." />}
        />
        <Route
          path="/diary"
          element={<ModulePlaceholder code="F06 / F07" title="Nhật ký dinh dưỡng & Theo dõi cân nặng" description="Lưu lịch sử bữa ăn kèm nutrientSnapshot bất biến và theo dõi xu hướng cân nặng trung tính." />}
        />
        <Route
          path="/settings"
          element={<ModulePlaceholder code="F01 / F02 / Privacy" title="Cài đặt & Quyền riêng tư" description="Quản lý consent, xuất dữ liệu cá nhân và xóa tài khoản." />}
        />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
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
