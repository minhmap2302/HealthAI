import { API_BASE, buildMutatingHeaders, parseJsonOrThrow } from './authClient';
import type { ProfessionalCategory } from './adminClient';

export type ReferralStatus = 'ACTIVE' | 'USED' | 'REVOKED' | 'EXPIRED';
export type AssignmentSource = 'ADMIN_PROPOSAL' | 'COACH_REFERRAL';

export interface CreateReferralRequest {
  expiresInHours?: number;
  note?: string | null;
}

export interface CreateReferralResponse {
  id: number;
  status: ReferralStatus;
  codeHint: string;
  note?: string | null;
  expiresAt: string;
  createdAt: string;
  referralToken: string;
  referralPath: string;
}

export interface ReferralSummaryItem {
  id: number;
  status: ReferralStatus;
  codeHint: string;
  note?: string | null;
  expiresAt: string;
  usedAt?: string | null;
  revokedAt?: string | null;
  createdAt: string;
}

export interface CoachReferralPageResponse {
  items: ReferralSummaryItem[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  activeCount: number;
  maxActiveAllowed: number;
}

export interface CoachReferralsQuery {
  status?: ReferralStatus | 'ALL';
  page?: number;
  size?: number;
}

export interface ReferralValidationResponse {
  valid: boolean;
  coachDisplayName: string;
  coachCategory: ProfessionalCategory;
  expiresAt: string;
}

export interface RedeemReferralResponse {
  assignmentId: number;
  assignmentStatus: 'PROPOSED';
  assignmentSource: AssignmentSource;
  coachDisplayName?: string | null;
  coachCategory?: ProfessionalCategory | null;
  dataSharingConsentGranted: false;
  messageVi: string;
}

export function formatReferralStatusLabel(status: ReferralStatus): string {
  switch (status) {
    case 'ACTIVE':
      return 'Đang hiệu lực';
    case 'USED':
      return 'Đã sử dụng';
    case 'REVOKED':
      return 'Đã thu hồi';
    case 'EXPIRED':
      return 'Đã hết hạn';
    default:
      return status;
  }
}

export async function fetchCoachReferrals(
  accessToken: string,
  query: CoachReferralsQuery = {}
): Promise<CoachReferralPageResponse> {
  const params = new URLSearchParams();
  if (query.status && query.status !== 'ALL') params.set('status', query.status);
  if (typeof query.page === 'number' && query.page >= 0) params.set('page', String(query.page));
  if (typeof query.size === 'number' && query.size > 0) params.set('size', String(query.size));

  const qs = params.toString();
  const url = `${API_BASE}/api/v1/coach/referrals${qs ? `?${qs}` : ''}`;

  const res = await fetch(url, {
    method: 'GET',
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${accessToken}`
    }
  });
  const data = await parseJsonOrThrow<CoachReferralPageResponse>(res);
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
    activeCount: typeof data.activeCount === 'number' ? data.activeCount : 0,
    maxActiveAllowed: typeof data.maxActiveAllowed === 'number' ? data.maxActiveAllowed : 20
  };
}

export async function createCoachReferral(
  accessToken: string,
  payload: CreateReferralRequest = {}
): Promise<CreateReferralResponse> {
  const body: Record<string, unknown> = {};
  if (typeof payload.expiresInHours === 'number') {
    body.expiresInHours = payload.expiresInHours;
  }
  const trimmedNote = payload.note?.trim();
  if (trimmedNote) {
    body.note = trimmedNote;
  }
  const res = await fetch(`${API_BASE}/api/v1/coach/referrals`, {
    method: 'POST',
    credentials: 'include',
    headers: buildMutatingHeaders(accessToken),
    body: JSON.stringify(body)
  });
  return parseJsonOrThrow<CreateReferralResponse>(res);
}

export async function revokeCoachReferral(
  accessToken: string,
  referralId: number
): Promise<ReferralSummaryItem> {
  const res = await fetch(`${API_BASE}/api/v1/coach/referrals/${referralId}/revoke`, {
    method: 'POST',
    credentials: 'include',
    headers: buildMutatingHeaders(accessToken)
  });
  return parseJsonOrThrow<ReferralSummaryItem>(res);
}

export async function validateReferralToken(token: string): Promise<ReferralValidationResponse> {
  const qs = new URLSearchParams({ token: token.trim() }).toString();
  const res = await fetch(`${API_BASE}/api/v1/referrals/validate?${qs}`, {
    method: 'GET',
    credentials: 'include',
    headers: { Accept: 'application/json' }
  });
  return parseJsonOrThrow<ReferralValidationResponse>(res);
}

export async function redeemReferralToken(
  accessToken: string,
  referralToken: string
): Promise<RedeemReferralResponse> {
  const res = await fetch(`${API_BASE}/api/v1/referrals/redeem`, {
    method: 'POST',
    credentials: 'include',
    headers: buildMutatingHeaders(accessToken),
    body: JSON.stringify({ referralToken: referralToken.trim() })
  });
  return parseJsonOrThrow<RedeemReferralResponse>(res);
}
