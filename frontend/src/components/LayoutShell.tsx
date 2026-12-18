import { Link, NavLink, Outlet } from 'react-router-dom';
import { useOptionalAuth } from '../auth/AuthContext';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Tổng quan', code: 'F08' },
  { to: '/log', label: 'Ghi bữa', code: 'F04/F05' },
  { to: '/diary', label: 'Nhật ký', code: 'F06/F07' },
  { to: '/settings', label: 'Cài đặt', code: 'F01/F02' }
];

export function LayoutShell() {
  const auth = useOptionalAuth();

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#F8FAFC] text-[#0F172A]">
      <aside className="hidden md:flex md:w-64 md:flex-col bg-white border-r border-slate-200 p-4 gap-2">
        <Link to="/dashboard" className="text-lg font-bold text-[#15803D] pb-3 border-b border-slate-100">
          CaloViet · HealthMate VN
        </Link>
        <p className="text-xs text-slate-600 mb-2">G0 Bootstrap · V1 18+ · Mock AI</p>
        <nav aria-label="Điều hướng chính" className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `min-h-[44px] px-3 py-2 rounded-lg flex items-center justify-between text-base font-medium ${
                  isActive ? 'bg-[#15803D] text-white' : 'text-slate-700 hover:bg-slate-100'
                }`
              }
            >
              <span>{item.label}</span>
              <span className="text-xs opacity-80">{item.code}</span>
            </NavLink>
          ))}
        </nav>
        {auth && (
          <div className="mt-auto pt-4 border-t border-slate-100 text-sm">
            {auth.user ? (
              <div className="space-y-2">
                <p className="text-xs text-slate-600 truncate" title={auth.user.email}>{auth.user.email}</p>
                <button
                  type="button"
                  onClick={() => void auth.logout()}
                  className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 font-medium"
                >
                  Đăng xuất
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-[#15803D] text-white flex items-center justify-center font-medium hover:bg-emerald-800"
              >
                Đăng nhập / Đăng ký
              </Link>
            )}
          </div>
        )}
      </aside>

      <header className="md:hidden bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
        <span className="font-bold text-[#15803D]">CaloViet</span>
        <div className="flex items-center gap-2">
          {auth && !auth.user && (
            <Link to="/login" className="text-xs font-medium text-[#15803D] underline">
              Đăng nhập
            </Link>
          )}
          <span className="text-xs px-2 py-1 rounded bg-amber-100 text-[#B45309]">G0 · 18+</span>
        </div>
      </header>

      <main className="flex-1 p-4 md:p-8 pb-24 md:pb-8 max-w-4xl w-full mx-auto">
        <Outlet />
      </main>

      <nav
        aria-label="Điều hướng di động"
        className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 grid grid-cols-4"
      >
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `min-h-[56px] flex flex-col items-center justify-center text-xs font-medium ${
                isActive ? 'text-[#15803D] font-semibold' : 'text-slate-600'
              }`
            }
          >
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
