import { API_BASE, buildMutatingHeaders, parseJsonOrThrow } from './authClient';

export type NotificationEventType =
  | 'COACH_APPLICATION_SUBMITTED'
  | 'COACH_APPLICATION_APPROVED'
  | 'COACH_APPLICATION_REJECTED';

export interface NotificationItem {
  id: number;
  eventType: NotificationEventType;
  referenceType?: string | null;
  referenceId?: string | null;
  titleVi: string;
  bodyVi: string;
  isRead: boolean;
  readAt?: string | null;
  createdAt: string;
}

export interface NotificationPageResponse {
  items: NotificationItem[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  unreadCount: number;
}

export interface NotificationsQuery {
  unreadOnly?: boolean;
  page?: number;
  size?: number;
}

export function formatNotificationEventLabel(eventType: NotificationEventType): string {
  switch (eventType) {
    case 'COACH_APPLICATION_SUBMITTED':
      return 'Đơn đăng ký HLV mới';
    case 'COACH_APPLICATION_APPROVED':
      return 'Đơn HLV được duyệt';
    case 'COACH_APPLICATION_REJECTED':
      return 'Đơn HLV bị từ chối';
    default:
      return eventType;
  }
}

export async function fetchNotifications(
  accessToken: string,
  query: NotificationsQuery = {}
): Promise<NotificationPageResponse> {
  const params = new URLSearchParams();
  if (query.unreadOnly) params.set('unreadOnly', 'true');
  if (typeof query.page === 'number' && query.page >= 0) params.set('page', String(query.page));
  if (typeof query.size === 'number' && query.size > 0) params.set('size', String(query.size));

  const qs = params.toString();
  const url = `${API_BASE}/api/v1/notifications${qs ? `?${qs}` : ''}`;

  const res = await fetch(url, {
    method: 'GET',
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${accessToken}`
    }
  });
  const data = await parseJsonOrThrow<NotificationPageResponse>(res);
  const items = Array.isArray(data.items) ? data.items : [];
  const size = typeof data.size === 'number' && data.size > 0 ? data.size : (query.size ?? 20);
  const page = typeof data.page === 'number' ? data.page : (query.page ?? 0);
  const totalElements = typeof data.totalElements === 'number' ? data.totalElements : items.length;
  const totalPages =
    typeof data.totalPages === 'number'
      ? data.totalPages
      : totalElements > 0
        ? Math.ceil(totalElements / size)
        : 0;
  return {
    items,
    page,
    size,
    totalElements,
    totalPages,
    unreadCount: typeof data.unreadCount === 'number' ? data.unreadCount : 0
  };
}

export async function markNotificationRead(
  accessToken: string,
  notificationId: number
): Promise<NotificationItem> {
  const res = await fetch(`${API_BASE}/api/v1/notifications/${notificationId}/read`, {
    method: 'PATCH',
    credentials: 'include',
    headers: buildMutatingHeaders(accessToken)
  });
  return parseJsonOrThrow<NotificationItem>(res);
}

export async function markAllNotificationsRead(accessToken: string): Promise<void> {
  const res = await fetch(`${API_BASE}/api/v1/notifications/read-all`, {
    method: 'POST',
    credentials: 'include',
    headers: buildMutatingHeaders(accessToken)
  });
  await parseJsonOrThrow<void>(res);
}
