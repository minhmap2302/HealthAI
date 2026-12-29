import {
  API_BASE,
  buildMutatingHeaders,
  parseJsonOrThrow,
  type AccountStatus,
  type UserRole
} from './authClient';

export type ProfessionalCategory =
  | 'PERSONAL_TRAINER'
  | 'FITNESS_COACH'
  | 'NUTRITION_PROFESSIONAL';

export const PROFESSIONAL_CATEGORY_OPTIONS: ReadonlyArray<{
  value: ProfessionalCategory;
  label: string;
}> = [
  { value: 'PERSONAL_TRAINER', label: 'Personal Trainer' },
  { value: 'FITNESS_COACH', label: 'Huấn luyện viên thể hình' },
  { value: 'NUTRITION_PROFESSIONAL', label: 'Chuyên gia dinh dưỡng' }
];

export function formatProfessionalCategory(category?: string | null): string {
  if (!category) return '—';
  const found = PROFESSIONAL_CATEGORY_OPTIONS.find((item) => item.value === category);
  return found ? found.label : category;
}

export interface AdminUserItem {
  id: number;
  email: string;
  displayName: string | null;
  role: UserRole;
  accountStatus: AccountStatus;
  createdAt: string | null;
  professionalCategory?: ProfessionalCategory | null;
}

export interface AdminUsersListResponse {
  items: AdminUserItem[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  total: number;
}

export interface AdminUsersQuery {
  q?: string;
  role?: UserRole | 'ALL';
  status?: AccountStatus | 'ALL';
  page?: number;
  size?: number;
}

export interface ProvisionCoachPayload {
  email: string;
  displayName: string;
  professionalCategory: ProfessionalCategory;
  bio?: string;
  birthDate?: string;
}

export interface ProvisionCoachResponse {
  coachUserId: number;
  accountStatus: AccountStatus;
  invitationExpiresAt: string;
  oneTimeActivationToken: string;
  activationPath: string;
}

export interface UpdateUserStatusPayload {
  status: 'ACTIVE' | 'SUSPENDED';
  reason?: string;
}

interface RawAdminUserRecord {
  id?: number;
  userId?: number;
  email?: string;
  displayName?: string | null;
  role?: UserRole;
  accountStatus?: AccountStatus;
  status?: AccountStatus;
  createdAt?: string | null;
  professionalCategory?: ProfessionalCategory | null;
}

function normalizeAdminUser(raw: RawAdminUserRecord): AdminUserItem {
  return {
    id: Number(raw.id ?? raw.userId ?? 0),
    email: String(raw.email ?? ''),
    displayName: raw.displayName ?? null,
    role: raw.role ?? 'CLIENT',
    accountStatus: raw.accountStatus ?? raw.status ?? 'ACTIVE',
    createdAt: raw.createdAt ?? null,
    professionalCategory: raw.professionalCategory ?? null
  };
}

export async function fetchAdminUsers(
  accessToken: string,
  query: AdminUsersQuery = {}
): Promise<AdminUsersListResponse> {
  const params = new URLSearchParams();
  if (query.q && query.q.trim()) params.set('q', query.q.trim());
  if (query.role && query.role !== 'ALL') params.set('role', query.role);
  if (query.status && query.status !== 'ALL') params.set('status', query.status);
  if (typeof query.page === 'number' && query.page >= 0) params.set('page', String(query.page));
  if (typeof query.size === 'number' && query.size > 0) params.set('size', String(query.size));

  const qs = params.toString();
  const url = `${API_BASE}/api/v1/admin/users${qs ? `?${qs}` : ''}`;

  const res = await fetch(url, {
    method: 'GET',
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${accessToken}`
    }
  });

  const data = await parseJsonOrThrow<
    | RawAdminUserRecord[]
    | {
        items?: RawAdminUserRecord[];
        content?: RawAdminUserRecord[];
        page?: number;
        size?: number;
        total?: number;
        totalElements?: number;
        totalPages?: number;
      }
  >(res);

  if (Array.isArray(data)) {
    const items = data.map(normalizeAdminUser);
    return {
      items,
      page: query.page ?? 0,
      size: query.size ?? Math.max(items.length, 20),
      totalElements: items.length,
      totalPages: items.length > 0 ? 1 : 0,
      total: items.length
    };
  }

  const rawList = Array.isArray(data.items)
    ? data.items
    : Array.isArray(data.content)
      ? data.content
      : [];
  const items = rawList.map(normalizeAdminUser);
  const totalElements =
    typeof data.totalElements === 'number'
      ? data.totalElements
      : typeof data.total === 'number'
        ? data.total
        : items.length;
  const page = typeof data.page === 'number' ? data.page : (query.page ?? 0);
  const size = typeof data.size === 'number' ? data.size : (query.size ?? 20);
  const totalPages =
    typeof data.totalPages === 'number'
      ? data.totalPages
      : totalElements > 0
        ? Math.ceil(totalElements / Math.max(size, 1))
        : 0;
  return { items, page, size, totalElements, totalPages, total: totalElements };
}

export async function provisionCoach(
  accessToken: string,
  payload: ProvisionCoachPayload
): Promise<ProvisionCoachResponse> {
  const body: Record<string, unknown> = {
    email: payload.email.trim(),
    displayName: payload.displayName.trim(),
    professionalCategory: payload.professionalCategory
  };
  if (payload.bio && payload.bio.trim()) {
    body.bio = payload.bio.trim();
  }
  if (payload.birthDate && payload.birthDate.trim()) {
    body.birthDate = payload.birthDate.trim();
  }

  const res = await fetch(`${API_BASE}/api/v1/admin/coaches`, {
    method: 'POST',
    credentials: 'include',
    headers: buildMutatingHeaders(accessToken),
    body: JSON.stringify(body)
  });

  const raw = await parseJsonOrThrow<{
    coachUserId?: number;
    userId?: number;
    id?: number;
    accountStatus?: AccountStatus;
    invitationExpiresAt?: string;
    expiresAt?: string;
    oneTimeActivationToken?: string;
    invitationToken?: string;
    activationPath?: string;
  }>(res);

  const token = raw.oneTimeActivationToken ?? raw.invitationToken ?? '';
  const activationPath =
    raw.activationPath ?? (token ? `/activate-invite?token=${encodeURIComponent(token)}` : '/activate-invite');

  return {
    coachUserId: Number(raw.coachUserId ?? raw.userId ?? raw.id ?? 0),
    accountStatus: raw.accountStatus ?? 'INVITED',
    invitationExpiresAt: raw.invitationExpiresAt ?? raw.expiresAt ?? '',
    oneTimeActivationToken: token,
    activationPath
  };
}

export async function updateAdminUserStatus(
  accessToken: string,
  userId: number,
  payload: UpdateUserStatusPayload
): Promise<AdminUserItem> {
  const res = await fetch(`${API_BASE}/api/v1/admin/users/${userId}/status`, {
    method: 'PATCH',
    credentials: 'include',
    headers: buildMutatingHeaders(accessToken),
    body: JSON.stringify(payload)
  });

  const raw = await parseJsonOrThrow<RawAdminUserRecord>(res);
  return normalizeAdminUser(raw);
}
