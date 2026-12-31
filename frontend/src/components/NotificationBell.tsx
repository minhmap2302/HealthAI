import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { fetchNotifications } from '../api/notificationClient';
import { useOptionalAuth } from '../auth/AuthContext';

/**
 * In-App Notification Bell Link for shared LayoutShell (ADMIN, COACH, CLIENT).
 * Displays live unreadCount badge (.cv-tabular) without disrupting unrelated tests.
 */
export function NotificationBell({ onNavigate }: { onNavigate?: () => void }) {
  const auth = useOptionalAuth();
  const location = useLocation();
  const accessToken = auth?.accessToken ?? null;
  const [unreadCount, setUnreadCount] = useState<number>(0);

  useEffect(() => {
    if (!accessToken) {
      setUnreadCount(0);
      return;
    }
    let active = true;
    // Defer background unread badge poll so primary page mutations/fetches complete first
    const timer = window.setTimeout(() => {
      fetchNotifications(accessToken, { unreadOnly: true, page: 0, size: 1 })
        .then((res) => {
          if (!active) return;
          setUnreadCount(res.unreadCount);
        })
        .catch(() => {
          // Silently ignore when backend/mock doesn't expose notifications
        });
    }, 450);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [accessToken, location.pathname]);

  if (!auth?.user) return null;

  return (
    <NavLink
      to="/notifications"
      onClick={onNavigate}
      aria-label={unreadCount > 0 ? `Thông báo (${unreadCount} chưa đọc)` : 'Thông báo'}
      className={({ isActive }) =>
        `group flex items-center justify-between gap-3 rounded-[12px] px-3.5 py-2.5 text-[13.5px] font-medium cv-transition ${
          isActive
            ? 'bg-white text-[#050505] shadow-[0_6px_22px_-8px_rgba(255,255,255,0.45)]'
            : 'text-[#A3A3A3] hover:bg-[#171717] hover:text-white border border-transparent hover:border-[#2B2B2B]'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <span className="flex items-center gap-3 min-w-0">
            <span
              aria-hidden="true"
              className={`w-5 text-center text-[14px] shrink-0 ${
                isActive ? 'text-[#050505]' : 'text-[#8C8C8C] group-hover:text-white'
              }`}
            >
              🔔
            </span>
            <span className="truncate">Thông báo</span>
          </span>
          {unreadCount > 0 && (
            <span
              data-testid="notification-unread-badge"
              className={`rounded-full px-2 py-0.5 text-[11px] font-semibold cv-tabular ${
                isActive ? 'bg-[#050505] text-white' : 'bg-white text-[#050505]'
              }`}
            >
              {unreadCount}
            </span>
          )}
        </>
      )}
    </NavLink>
  );
}
