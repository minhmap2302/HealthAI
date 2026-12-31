import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ApiProblemError, isSessionRevokedError } from '../api/authClient';
import { formatDateTimeVn } from '../api/coachApplicationClient';
import {
  fetchNotifications,
  formatNotificationEventLabel,
  markAllNotificationsRead,
  markNotificationRead,
  type NotificationItem
} from '../api/notificationClient';
import { useAuth } from '../auth/AuthContext';
import {
  Badge,
  BentoPanel,
  BentoSectionHeader,
  Button,
  EmptyState,
  NotificationBanner,
  StateBanner
} from '../components/ui/Primitives';

/**
 * In-App Notifications Page (/notifications — accessible to ADMIN, COACH, CLIENT).
 * - Owner-scoped notifications (zero private health PII, no Email/Push).
 * - Supports All / Unread filter, mark single read, mark all read, and contextual links.
 */
export function NotificationsPage() {
  const { accessToken, role, handleSessionRevoked } = useAuth();

  const [items, setItems] = useState<NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [markingAll, setMarkingAll] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadNotifications = useCallback(async () => {
    if (!accessToken) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setLoadError(null);
    try {
      const res = await fetchNotifications(accessToken, { unreadOnly, page: 0, size: 30 });
      setItems(res.items);
      setUnreadCount(res.unreadCount);
    } catch (err) {
      if (isSessionRevokedError(err)) {
        handleSessionRevoked(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      setLoadError(
        err instanceof ApiProblemError
          ? err.messageVi
          : 'Không thể tải danh sách thông báo lúc này. Vui lòng thử lại.'
      );
    } finally {
      setLoading(false);
    }
  }, [accessToken, unreadOnly, handleSessionRevoked]);

  useEffect(() => {
    void loadNotifications();
  }, [loadNotifications]);

  async function handleMarkRead(item: NotificationItem) {
    if (!accessToken || busyId !== null || item.isRead) return;
    setBusyId(item.id);
    try {
      await markNotificationRead(accessToken, item.id);
      await loadNotifications();
    } catch (err) {
      if (isSessionRevokedError(err)) {
        handleSessionRevoked(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      setLoadError(
        err instanceof ApiProblemError ? err.messageVi : 'Không thể cập nhật trạng thái thông báo.'
      );
    } finally {
      setBusyId(null);
    }
  }

  async function handleMarkAllRead() {
    if (!accessToken || markingAll || unreadCount === 0) return;
    setMarkingAll(true);
    try {
      await markAllNotificationsRead(accessToken);
      setFeedback('Đã đánh dấu tất cả thông báo là đã đọc.');
      await loadNotifications();
    } catch (err) {
      if (isSessionRevokedError(err)) {
        handleSessionRevoked(err instanceof ApiProblemError ? err.messageVi : undefined);
        return;
      }
      setLoadError(
        err instanceof ApiProblemError ? err.messageVi : 'Không thể đánh dấu tất cả thông báo.'
      );
    } finally {
      setMarkingAll(false);
    }
  }

  function resolveLink(item: NotificationItem): { to: string; label: string } | null {
    if (item.eventType === 'COACH_APPLICATION_SUBMITTED' && role === 'ADMIN') {
      return { to: '/admin/coach-applications', label: 'Mở hàng đợi xét duyệt →' };
    }
    if (
      (item.eventType === 'COACH_APPLICATION_APPROVED' ||
        item.eventType === 'COACH_APPLICATION_REJECTED') &&
      role === 'CLIENT'
    ) {
      return { to: '/profile', label: 'Xem trạng thái đơn →' };
    }
    return null;
  }

  return (
    <div className="space-y-6">
      <BentoSectionHeader
        eyebrow="Hộp thư nội bộ"
        title="Thông báo trong ứng dụng"
        description="Cập nhật trạng thái xét duyệt đơn Huấn luyện viên và các sự kiện quan trọng trong phạm vi tài khoản của bạn."
        actions={
          <>
            <Badge tone={unreadCount > 0 ? 'warning' : 'neutral'}>
              {unreadCount} chưa đọc
            </Badge>
            <Button
              variant="secondary"
              size="sm"
              disabled={loading}
              onClick={() => void loadNotifications()}
            >
              Tải lại
            </Button>
            <Button
              variant="primary"
              size="sm"
              disabled={markingAll || unreadCount === 0}
              onClick={() => void handleMarkAllRead()}
            >
              {markingAll ? 'Đang cập nhật...' : 'Đánh dấu tất cả đã đọc'}
            </Button>
          </>
        }
      />

      {feedback && (
        <NotificationBanner tone="success" onDismiss={() => setFeedback(null)}>
          {feedback}
        </NotificationBanner>
      )}

      <BentoPanel variant="elevated" className="overflow-hidden">
        <div className="px-4 sm:px-6 py-3.5 border-b border-[#2B2B2B] bg-[#111111]/95 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setUnreadOnly(false)}
            className={`min-h-[36px] rounded-full px-3.5 py-1.5 text-[12px] font-medium cursor-pointer cv-transition ${
              !unreadOnly
                ? 'bg-white text-[#050505]'
                : 'bg-[#171717] border border-[#303030] text-[#A3A3A3] hover:text-white'
            }`}
          >
            Tất cả thông báo
          </button>
          <button
            type="button"
            onClick={() => setUnreadOnly(true)}
            className={`min-h-[36px] rounded-full px-3.5 py-1.5 text-[12px] font-medium cursor-pointer cv-transition ${
              unreadOnly
                ? 'bg-white text-[#050505]'
                : 'bg-[#171717] border border-[#303030] text-[#A3A3A3] hover:text-white'
            }`}
          >
            Chỉ chưa đọc ({unreadCount})
          </button>
        </div>

        {loadError ? (
          <div className="p-5 sm:p-6">
            <StateBanner
              kind="error"
              title="Không thể tải thông báo"
              message={loadError}
              action={
                <Button variant="secondary" size="sm" onClick={() => void loadNotifications()}>
                  Thử lại
                </Button>
              }
            />
          </div>
        ) : loading ? (
          <div className="p-10 text-center text-[13px] text-[#A3A3A3]" role="status">
            Đang tải danh sách thông báo...
          </div>
        ) : items.length === 0 ? (
          <div className="p-5 sm:p-6">
            <EmptyState
              title={unreadOnly ? 'Không còn thông báo chưa đọc' : 'Chưa có thông báo nào'}
              description="Khi có cập nhật mới liên quan đến tài khoản hoặc quy trình xét duyệt, thông báo sẽ hiển thị tại đây."
            />
          </div>
        ) : (
          <ul className="divide-y divide-[#242424]">
            {items.map((item) => {
              const ctxLink = resolveLink(item);
              return (
                <li
                  key={item.id}
                  className={`p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    item.isRead ? 'bg-transparent' : 'bg-white/[0.03]'
                  }`}
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={item.isRead ? 'neutral' : 'warning'}>
                        {item.isRead ? 'Đã đọc' : 'Chưa đọc'}
                      </Badge>
                      <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#9E9E9E]">
                        {formatNotificationEventLabel(item.eventType)}
                      </span>
                      <span className="text-[12px] text-[#8E8E8E] cv-tabular">
                        {formatDateTimeVn(item.createdAt)}
                      </span>
                    </div>
                    <p className="text-[14px] font-semibold text-white">{item.titleVi}</p>
                    <p className="text-[13px] text-[#B0B0B0] leading-relaxed">{item.bodyVi}</p>
                    {ctxLink && (
                      <Link
                        to={ctxLink.to}
                        className="inline-flex items-center text-[12.5px] font-medium text-white hover:text-[var(--color-cv-gold)] cv-transition pt-0.5"
                      >
                        {ctxLink.label}
                      </Link>
                    )}
                  </div>

                  {!item.isRead && (
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={busyId === item.id}
                      onClick={() => void handleMarkRead(item)}
                      className="shrink-0"
                    >
                      {busyId === item.id ? 'Đang lưu...' : 'Đánh dấu đã đọc'}
                    </Button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </BentoPanel>
    </div>
  );
}
