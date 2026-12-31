import {
  API_BASE,
  buildMutatingHeaders,
  parseJsonOrThrow,
  type AccountStatus
} from './authClient';
import type { ProfessionalCategory } from './adminClient';

export type CoachApplicationStatus = 'PENDING_REVIEW' | 'APPROVED' | 'REJECTED';

export interface PublicCoachApplicationRequest {
  email: string;
  password: string;
  displayName: string;
  birthDate: string;
  ageConfirmed18Plus: boolean;
  coreConsentGranted: boolean;
  professionalCategory: ProfessionalCategory;
  bio?: string | null;
  qualificationsSummary: string;
  nonMedicalScopeAcknowledged: boolean;
}

export interface UpgradeCoachApplicationRequest {
  professionalCategory: ProfessionalCategory;
  bio?: string | null;
  qualificationsSummary: string;
  nonMedicalScopeAcknowledged: boolean;
}

export interface CoachApplicationResponse {
  id: number;
  userId: number;
  applicantEmail: string;
  applicantDisplayName?: string | null;
  applicantAccountStatus: AccountStatus;
  status: CoachApplicationStatus;
  professionalCategory: ProfessionalCategory;
  bio?: string | null;
  qualificationsSummary: string;
  nonMedicalScopeAcknowledged: boolean;
  submittedAt: string;
  reviewedByAdminId?: number | null;
  reviewedAt?: string | null;
  reviewNote?: string | null;
  rejectionReason?: string | null;
}

export interface ApplicantStatusResponse {
  hasApplication: boolean;
  canSubmitNewApplication: boolean;
  nextEligibleAt?: string | null;
  latestApplication?: CoachApplicationResponse | null;
}

export interface AdminCoachApplicationPageResponse {
  items: CoachApplicationResponse[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface AdminCoachApplicationsQuery {
  status?: CoachApplicationStatus | 'ALL';
  q?: string;
  page?: number;
  size?: number;
}

export interface ApproveCoachApplicationRequest {
  reviewNote?: string;
}

export interface RejectCoachApplicationRequest {
  rejectionReason: string;
}

const VN_TZ = 'Asia/Ho_Chi_Minh';

export function formatCoachApplicationStatusLabel(status: CoachApplicationStatus): string {
  switch (status) {
    case 'PENDING_REVIEW':
      return 'Đang chờ xét duyệt';
    case 'APPROVED':
      return 'Đã phê duyệt';
    case 'REJECTED':
      return 'Đã từ chối';
    default:
      return status;
  }
}

export function formatDateTimeVn(iso?: string | null, withSeconds = false): string {
  if (!iso) return '—';
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleString('vi-VN', {
    timeZone: VN_TZ,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    ...(withSeconds ? { second: '2-digit' } : {}),
    hour12: false
  });
}

export function formatCountdownVi(remainingMs: number): string {
  const sec = Math.max(0, Math.floor(remainingMs / 1000));
  const hours = Math.floor(sec / 3600);
  const minutes = Math.floor((sec % 3600) / 60);
  const seconds = sec % 60;
  const pad2 = (n: number) => String(n).padStart(2, '0');
  return `${pad2(hours)} giờ ${pad2(minutes)} phút ${pad2(seconds)} giây`;
}

export async function submitPublicCoachApplication(
  payload: PublicCoachApplicationRequest
): Promise<CoachApplicationResponse> {
  const res = await fetch(`${API_BASE}/api/v1/coach-applications`, {
    method: 'POST',
    credentials: 'include',
    headers: buildMutatingHeaders(),
    body: JSON.stringify({
      email: payload.email.trim(),
      password: payload.password,
      displayName: payload.displayName.trim(),
      birthDate: payload.birthDate,
      ageConfirmed18Plus: payload.ageConfirmed18Plus,
      coreConsentGranted: payload.coreConsentGranted,
      professionalCategory: payload.professionalCategory,
      bio: payload.bio?.trim() || null,
      qualificationsSummary: payload.qualificationsSummary.trim(),
      nonMedicalScopeAcknowledged: payload.nonMedicalScopeAcknowledged
    })
  });
  return parseJsonOrThrow<CoachApplicationResponse>(res);
}

export async function submitUpgradeCoachApplication(
  accessToken: string,
  payload: UpgradeCoachApplicationRequest
): Promise<CoachApplicationResponse> {
  const res = await fetch(`${API_BASE}/api/v1/coach-applications/upgrade`, {
    method: 'POST',
    credentials: 'include',
    headers: buildMutatingHeaders(accessToken),
    body: JSON.stringify({
      professionalCategory: payload.professionalCategory,
      bio: payload.bio?.trim() || null,
      qualificationsSummary: payload.qualificationsSummary.trim(),
      nonMedicalScopeAcknowledged: payload.nonMedicalScopeAcknowledged
    })
  });
  return parseJsonOrThrow<CoachApplicationResponse>(res);
}

export async function fetchMyCoachApplicationStatus(
  accessToken: string
): Promise<ApplicantStatusResponse> {
  const res = await fetch(`${API_BASE}/api/v1/coach-applications/me`, {
    method: 'GET',
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${accessToken}`
    }
  });
  return parseJsonOrThrow<ApplicantStatusResponse>(res);
}

export async function fetchAdminCoachApplications(
  accessToken: string,
  query: AdminCoachApplicationsQuery = {}
): Promise<AdminCoachApplicationPageResponse> {
  const params = new URLSearchParams();
  if (query.status && query.status !== 'ALL') params.set('status', query.status);
  if (query.q && query.q.trim()) params.set('q', query.q.trim());
  if (typeof query.page === 'number' && query.page >= 0) params.set('page', String(query.page));
  if (typeof query.size === 'number' && query.size > 0) params.set('size', String(query.size));

  const qs = params.toString();
  const url = `${API_BASE}/api/v1/admin/coach-applications${qs ? `?${qs}` : ''}`;

  const res = await fetch(url, {
    method: 'GET',
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${accessToken}`
    }
  });
  const data = await parseJsonOrThrow<AdminCoachApplicationPageResponse>(res);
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
  return { items, page, size, totalElements, totalPages };
}

export async function fetchAdminCoachApplicationDetail(
  accessToken: string,
  applicationId: number
): Promise<CoachApplicationResponse> {
  const res = await fetch(`${API_BASE}/api/v1/admin/coach-applications/${applicationId}`, {
    method: 'GET',
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${accessToken}`
    }
  });
  return parseJsonOrThrow<CoachApplicationResponse>(res);
}

export async function approveAdminCoachApplication(
  accessToken: string,
  applicationId: number,
  payload: ApproveCoachApplicationRequest = {}
): Promise<CoachApplicationResponse> {
  const note = payload.reviewNote?.trim();
  const res = await fetch(`${API_BASE}/api/v1/admin/coach-applications/${applicationId}/approve`, {
    method: 'POST',
    credentials: 'include',
    headers: buildMutatingHeaders(accessToken),
    body: JSON.stringify(note ? { reviewNote: note } : {})
  });
  return parseJsonOrThrow<CoachApplicationResponse>(res);
}

export async function rejectAdminCoachApplication(
  accessToken: string,
  applicationId: number,
  payload: RejectCoachApplicationRequest
): Promise<CoachApplicationResponse> {
  const res = await fetch(`${API_BASE}/api/v1/admin/coach-applications/${applicationId}/reject`, {
    method: 'POST',
    credentials: 'include',
    headers: buildMutatingHeaders(accessToken),
    body: JSON.stringify({
      rejectionReason: payload.rejectionReason.trim()
    })
  });
  return parseJsonOrThrow<CoachApplicationResponse>(res);
}
