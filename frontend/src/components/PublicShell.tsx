import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { getHomeRouteForRole, resolveUserRole } from '../api/authClient';
import { useOptionalAuth } from '../auth/AuthContext';
import { BrandLogoMark, PillLink } from './ui/Primitives';

interface PublicShellProps {
  children: ReactNode;
  navLinks?: ReadonlyArray<{ href: string; label: string }>;
}

/**
 * Shared Public Shell (CDL v1.3 Candidate — Global Bento Space).
 * Used across public pages (Landing Page, Not-Found Page) so public entry
 * surfaces share identical navigation, monochrome header/footer, and space identity.
 */
export function PublicShell({ children, navLinks = [] }: PublicShellProps) {
  const auth = useOptionalAuth();
  const isAuthenticated = Boolean(auth?.user);
  const homeRoute = auth?.user ? getHomeRouteForRole(resolveUserRole(auth.user)) : '/auth?mode=register';

  return (
    <div data-testid="public-shell" className="min-h-screen bg-[#050505] text-white flex flex-col">
      <header className="sticky top-0 z-30 border-b border-white/10 cv-glass-bar">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <Link to="/" className="flex items-center gap-2.5 shrink-0">
              <BrandLogoMark size="md" />
              <span className="text-[15px] font-semibold tracking-tight text-white">CaloViet</span>
            </Link>
            {navLinks.length > 0 && (
              <nav
                aria-label="Điều hướng chính"
                className="hidden md:flex items-center gap-1 ml-4 text-[14px] text-[#A3A3A3]"
              >
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="rounded-full px-3 py-1.5 hover:bg-white/8 hover:text-white cv-transition"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isAuthenticated ? (
              <PillLink to={homeRoute} variant="primary" size="sm">
                Mở không gian làm việc →
              </PillLink>
            ) : (
              <>
                <PillLink to="/auth?mode=login" variant="secondary" size="sm">
                  Đăng nhập
                </PillLink>
                <PillLink to="/auth?mode=register" variant="primary" size="sm">
                  Bắt đầu (18+)
                </PillLink>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col">{children}</div>

      <footer className="mt-auto border-t border-[#242424] bg-[#050505] py-8">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#B0B0B0]">
          <div className="flex items-center gap-3">
            <BrandLogoMark size="sm" />
            <span>CaloViet · HealthMate AI Vietnam — Hiểu cơ thể, sống khỏe mỗi ngày.</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/auth?mode=login" className="hover:text-white cv-transition">Đăng nhập</Link>
            <Link to="/auth?mode=register" className="hover:text-white cv-transition">Đăng ký (18+)</Link>
            <Link to="/activate-invite" className="hover:text-[var(--color-cv-gold)] cv-transition">Kích hoạt Coach</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
