import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { resolveUserRole, type UserRole } from '../api/authClient';
import { useOptionalAuth } from '../auth/AuthContext';
import { NotificationBell } from './NotificationBell';
import { BentoNavItem, BrandLogoMark, Button, RoleBadge } from './ui/Primitives';

interface NavEntry {
  to: string;
  label: string;
  icon: string;
  end?: boolean;
}

const CLIENT_NAV_ITEMS: readonly NavEntry[] = [
  { to: '/dashboard', label: 'Tổng quan', icon: '⌂' },
  { to: '/log', label: 'Ghi ăn', icon: '+' },
  { to: '/scan', label: 'Quét', icon: '◎' },
  { to: '/diary', label: 'Nhật ký', icon: '☰' },
  { to: '/profile', label: 'Hồ sơ', icon: '○' }
];

const COACH_NAV_ITEMS: readonly NavEntry[] = [
  { to: '/coach', label: 'Không gian Coach', icon: '◆', end: true }
];

const ADMIN_NAV_ITEMS: readonly NavEntry[] = [
  { to: '/admin/users', label: 'Tài khoản & Coach', icon: '◎' },
  { to: '/admin/coach-applications', label: 'Duyệt đơn Coach', icon: '✦' },
  { to: '/admin/assignments', label: 'Phân công đồng hành', icon: '⇄' },
  { to: '/admin/foods', label: 'Từ điển món Việt', icon: '☰' }
];

interface RoleShellConfig {
  brandTitle: string;
  brandSubtitle: string;
  homePath: string;
  navAriaLabel: string;
  navItems: readonly NavEntry[];
  governanceTone: 'neutral' | 'warning';
  governanceTitle: string;
  governanceBody: string;
  maxWidthClass: string;
}

const ROLE_SHELL_CONFIG: Record<UserRole, RoleShellConfig> = {
  ADMIN: {
    brandTitle: 'CaloViet Admin',
    brandSubtitle: 'Không gian điều phối hệ thống',
    homePath: '/admin/users',
    navAriaLabel: 'Điều hướng Quản trị',
    navItems: ADMIN_NAV_ITEMS,
    governanceTone: 'neutral',
    governanceTitle: 'Ranh giới riêng tư Quản trị',
    governanceBody:
      'Chỉ quản lý siêu dữ liệu vận hành tài khoản — hoàn toàn tách biệt khỏi hồ sơ sức khỏe và nhật ký cá nhân.',
    maxWidthClass: 'max-w-[1180px]'
  },
  COACH: {
    brandTitle: 'CaloViet Coach',
    brandSubtitle: 'Không gian đồng hành dinh dưỡng',
    homePath: '/coach',
    navAriaLabel: 'Điều hướng Huấn luyện viên',
    navItems: COACH_NAV_ITEMS,
    governanceTone: 'warning',
    governanceTitle: 'Ranh giới chuyên môn phi y khoa',
    governanceBody:
      'Công cụ hỗ trợ theo dõi dinh dưỡng phi lâm sàng — không chẩn đoán, không kê đơn và không thay thế bác sĩ.',
    maxWidthClass: 'max-w-[1160px]'
  },
  CLIENT: {
    brandTitle: 'CaloViet',
    brandSubtitle: 'Không gian sức khỏe cá nhân (18+)',
    homePath: '/dashboard',
    navAriaLabel: 'Điều hướng khách hàng',
    navItems: CLIENT_NAV_ITEMS,
    governanceTone: 'warning',
    governanceTitle: 'Trợ lý dinh dưỡng AI',
    governanceBody: 'Tính năng đang tạm khóa để kiểm định an toàn trước khi mở rộng.',
    maxWidthClass: 'max-w-[1120px]'
  }
};

interface LayoutShellProps {
  children: ReactNode;
  roleVariant?: 'admin' | 'coach' | 'client';
}

interface AccessNoticeState {
  accessNotice?: string;
}

function getInitials(displayName?: string | null, email?: string | null): string {
  const source = (displayName && displayName.trim()) || (email && email.trim()) || 'CV';
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

/**
 * Unified Bento Space Application Shell (CDL V1.2 — Bento Space Evolution).
 * - Fixed full-viewport desktop left sidebar across ALL operational workspaces (ADMIN, COACH, CLIENT).
 * - Independent scrollable navigation rail + pinned brand header and pinned account/logout footer.
 * - Independent main content scrolling with zero overlap and zero double scrollbars.
 * - Accessible mobile/tablet slide-over navigation drawer (backdrop click, Escape key, focus management).
 * - Zero canvas particles on operational screens; zero preview bypass links.
 */
export function LayoutShell({ children, roleVariant }: LayoutShellProps) {
  const auth = useOptionalAuth();
  const location = useLocation();
  const accessNotice = (location.state as AccessNoticeState | null)?.accessNotice ?? null;

  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeDrawerRef = useRef<HTMLButtonElement | null>(null);
  const drawerPanelRef = useRef<HTMLDivElement | null>(null);
  const wasDrawerOpenRef = useRef(false);

  const effectiveRole: UserRole =
    roleVariant === 'admin'
      ? 'ADMIN'
      : roleVariant === 'coach'
        ? 'COACH'
        : roleVariant === 'client'
          ? 'CLIENT'
          : auth?.user
            ? resolveUserRole(auth.user)
            : 'CLIENT';

  const cfg = ROLE_SHELL_CONFIG[effectiveRole];

  // Auto-close mobile drawer when route changes
  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  // Accessible Escape dismissal, focus containment (Tab / Shift+Tab trap), body scroll lock, and focus restoration
  useEffect(() => {
    if (drawerOpen) {
      wasDrawerOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      closeDrawerRef.current?.focus();

      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          setDrawerOpen(false);
          return;
        }
        if (event.key === 'Tab' && drawerPanelRef.current) {
          const focusables = drawerPanelRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          );
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener('keydown', onKeyDown);
      return () => {
        document.body.style.overflow = previousOverflow;
        window.removeEventListener('keydown', onKeyDown);
      };
    }
    if (wasDrawerOpenRef.current) {
      wasDrawerOpenRef.current = false;
      menuTriggerRef.current?.focus();
    }
  }, [drawerOpen]);

  function renderSidebarContents(onNavigate?: () => void) {
    return (
      <>
        {/* Top Pinned Workspace Brand Header */}
        <div className="shrink-0 p-5 border-b border-[#222222] space-y-3">
          <Link to={cfg.homePath} onClick={onNavigate} className="flex items-center gap-3 min-w-0">
            <BrandLogoMark size="md" />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-tight text-white truncate">
                {cfg.brandTitle}
              </p>
              <p className="mt-0.5 text-[11px] text-[#B0B0B0] truncate">{cfg.brandSubtitle}</p>
            </div>
          </Link>
          <div>
            <RoleBadge role={effectiveRole} />
          </div>
        </div>

        {/* Middle Independently Scrollable Navigation Region */}
        <div className="flex-1 min-h-0 overflow-y-auto cv-scroll-thin p-4 space-y-5">
          <nav aria-label={cfg.navAriaLabel} className="space-y-1.5">
            {cfg.navItems.map((item) => (
              <BentoNavItem
                key={item.to}
                to={item.to}
                label={item.label}
                icon={item.icon}
                end={item.end}
                onClick={onNavigate}
              />
            ))}
            <NotificationBell onNavigate={onNavigate} />
          </nav>

          <div
            className={`rounded-[14px] border p-3.5 text-[12px] space-y-1.5 leading-relaxed ${
              cfg.governanceTone === 'warning'
                ? 'border-[var(--color-cv-warn-border)] bg-[var(--color-cv-warn-bg)] text-[var(--color-cv-warn-ink)]'
                : 'border-[#2B2B2B] bg-[#121212] text-[#A3A3A3]'
            }`}
          >
            <p className={`font-semibold ${cfg.governanceTone === 'neutral' ? 'text-white' : ''}`}>
              {cfg.governanceTitle}
            </p>
            <p>{cfg.governanceBody}</p>
          </div>
        </div>

        {/* Bottom Pinned Account Identity & Logout Footer */}
        <div className="shrink-0 border-t border-[#222222] bg-[#080808]/95 p-4 space-y-3">
          {auth?.user ? (
            <>
              <div className="flex items-center gap-3 min-w-0">
                <span
                  aria-hidden="true"
                  className="h-9 w-9 rounded-full border border-[#383838] bg-[#171717] text-[12px] font-semibold text-white inline-flex items-center justify-center shrink-0"
                >
                  {getInitials(auth.user.displayName, auth.user.email)}
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-white truncate">
                    {auth.user.displayName || auth.user.email}
                  </p>
                  <p className="text-[11px] text-[#8E8E8E] truncate">{auth.user.email}</p>
                </div>
              </div>
              <Button
                variant="secondary"
                size="sm"
                fullWidth
                onClick={() => {
                  onNavigate?.();
                  void auth.logout();
                }}
              >
                Đăng xuất
              </Button>
            </>
          ) : (
            <Link
              to="/auth?mode=login"
              onClick={onNavigate}
              className="w-full min-h-[38px] rounded-full bg-white text-[#050505] text-[13px] font-medium inline-flex items-center justify-center hover:bg-[#E5E5E5] cv-transition"
            >
              Đăng nhập / Đăng ký
            </Link>
          )}
        </div>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {/* Shared Fixed Full-Viewport Desktop Left Sidebar (ADMIN, COACH, CLIENT) */}
      <aside
        data-testid="fixed-desktop-sidebar"
        aria-label="Thanh bên cố định"
        className="hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:w-[268px] lg:h-screen lg:flex-col cv-sidebar-rail"
      >
        {renderSidebarContents()}
      </aside>

      {/* Mobile & Tablet Compact Sticky Top Header (< 1024px) */}
      <header className="lg:hidden sticky top-0 z-30 h-14 border-b border-[#262626] cv-glass-bar px-3.5 sm:px-5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            ref={menuTriggerRef}
            type="button"
            aria-label="Mở thanh điều hướng"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setDrawerOpen(true)}
            className="h-9 w-9 rounded-[10px] border border-[#303030] bg-[#141414] text-white hover:bg-[#222222] inline-flex items-center justify-center shrink-0 cursor-pointer cv-transition"
          >
            <span aria-hidden="true" className="text-[16px] leading-none">
              ☰
            </span>
          </button>
          <Link to={cfg.homePath} className="flex items-center gap-2 min-w-0">
            <BrandLogoMark size="sm" />
            <span className="text-[14px] font-semibold text-white truncate">{cfg.brandTitle}</span>
          </Link>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {auth?.user ? (
            <Button variant="secondary" size="sm" onClick={() => void auth.logout()}>
              Đăng xuất
            </Button>
          ) : (
            <Link
              to="/auth?mode=login"
              className="min-h-[34px] rounded-full bg-white px-3.5 text-[12px] font-medium text-[#050505] inline-flex items-center"
            >
              Đăng nhập
            </Link>
          )}
        </div>
      </header>

      {/* Accessible Slide-Over Mobile/Tablet Navigation Drawer */}
      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Thanh điều hướng ứng dụng"
          className="lg:hidden fixed inset-0 z-50 flex"
        >
          <div
            aria-hidden="true"
            className="fixed inset-0 bg-black/75 backdrop-blur-[4px]"
            onClick={() => setDrawerOpen(false)}
          />
          <div
            ref={drawerPanelRef}
            className="relative z-10 flex h-full w-[min(300px,86vw)] flex-col cv-sidebar-rail shadow-[var(--shadow-cv-window)]"
          >
            <div className="flex items-center justify-between px-4 pt-3 pb-1">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#A3A3A3]">
                Điều hướng
              </span>
              <button
                ref={closeDrawerRef}
                type="button"
                aria-label="Đóng thanh điều hướng"
                onClick={() => setDrawerOpen(false)}
                className="h-8 w-8 rounded-full border border-[#303030] bg-[#171717] text-[#D4D4D4] hover:text-white inline-flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>
            {renderSidebarContents(() => setDrawerOpen(false))}
          </div>
        </div>
      )}

      {/* Independently Scrollable Main Content Canvas (Offset by 268px on Desktop — Zero Overlap) */}
      <div className="lg:pl-[268px] min-h-screen flex flex-col cv-space-workspace">
        <main
          className={`flex-1 min-w-0 px-4 pt-6 sm:px-6 lg:px-9 lg:py-8 ${
            effectiveRole === 'CLIENT' ? 'pb-28 lg:pb-10' : 'pb-12'
          }`}
        >
          <div className={`mx-auto w-full ${cfg.maxWidthClass} space-y-6`}>
            {accessNotice && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-[14px] border border-[var(--color-cv-warn-border)] bg-[var(--color-cv-warn-bg)] px-4 py-3 text-[13px] text-[var(--color-cv-warn-ink)]"
              >
                {accessNotice}
              </div>
            )}
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Floating Glass 5-Tab Quick Dock for Client Role (< 1024px) */}
      {effectiveRole === 'CLIENT' && (
        <nav
          aria-label="Thanh điều hướng di động"
          className="lg:hidden fixed bottom-3 left-3 right-3 z-30 rounded-[18px] border border-[#383838] cv-glass-dock px-2 py-1.5 shadow-[var(--shadow-cv-card)]"
        >
          <ul className="grid grid-cols-5 gap-1">
            {CLIENT_NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `flex flex-col items-center justify-center rounded-[12px] py-1.5 text-[11px] font-medium cv-transition ${
                      isActive
                        ? 'bg-white text-[#050505]'
                        : 'text-[#A3A3A3] hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  <span aria-hidden="true" className="text-[15px] leading-none mb-0.5">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
