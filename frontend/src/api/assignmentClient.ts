import {
  API_BASE,
  ApiProblemError,
  buildMutatingHeaders,
  parseJsonOrThrow,
  type ClientBusinessState,
  type ConsentPurpose
} from './authClient';
import type { ProfessionalCategory } from './adminClient';

export type AssignmentStatus = 'PROPOSED' | 'ACTIVE' | 'DECLINED' | 'ENDED';

export const COACH_CONSENT_POLICY_VERSION = 'cr3-v1';

export interface AssignmentResponse {
  id: number;
  coachId: number;
  coachDisplayName?: string | null;
  coachEmail?: string | null;
  coachCategory?: ProfessionalCategory | null;
  clientId: number;
  clientDisplayName?: string | null;
  clientEmail?: string | null;
  assignedByAdminId: number;
  status: AssignmentStatus;
  proposedAt: string;
  activatedAt?: string | null;
  endedAt?: string | null;
  endReason?: string | null;
  dataSharingConsentGranted: boolean;
  consentRecordedAt?: string | null;
  consentPolicyVersion?: string | null;
}

export interface AdminAssignmentPageResponse {
  items: AssignmentResponse[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface AdminAssignmentsQuery {
  status?: AssignmentStatus | 'ALL';
  coachId?: number;
  clientId?: number;
  page?: number;
  size?: number;
}

export interface ProposeAssignmentRequest {
  coachId: number;
  clientId: number;
}

export interface EndAssignmentRequest {
  reason?: string;
}

export interface DeclineAssignmentRequest {
  reason?: string;
}

export interface AssignmentConsentUpdateRequest {
  granted: boolean;
  policyVersion: string;
}

export interface ClientAssignmentsResponse {
  clientBusinessState: ClientBusinessState;
  activeAssignment: AssignmentResponse | null;
  pendingAssignments: AssignmentResponse[];
  historicalAssignments: AssignmentResponse[];
}

export interface ConsentRecordItem {
  id: number;
  purpose: ConsentPurpose;
  assignmentId?: number | null;
  policyVersion: string;
  granted: boolean;
  recordedAt: string;
  revokedAt?: string | null;
}

export interface ConsentHistoryResponse {
  items: ConsentRecordItem[];
}

export interface AuthorizedCoachClientItem {
  assignmentId: number;
  clientId: number;
  clientDisplayName?: string | null;
  clientEmail: string;
  activatedAt: string;
  dataSharingConsentGranted: boolean;
  consentGrantedAt: string;
}

export interface AuthorizedCoachClientListResponse {
  items: AuthorizedCoachClientItem[];
  total: number;
}

export interface CoachClientAccessCheckResponse {
  authorized: boolean;
  assignmentId: number;
  clientId: number;
  clientDisplayName?: string | null;
  activatedAt: string;
  historicalVisibilityBoundary?: string;
  dataSharingConsentGranted: boolean;
  consentPolicyVersion?: string;
}

export function isCoachAccessDeniedError(err: unknown): boolean {
  return (
    err instanceof ApiProblemError &&
    err.status === 403 &&
    err.errorCode === 'COACH_ACCESS_DENIED_OR_REVOKED'
  );
}

export function formatAssignmentStatusLabel(status: AssignmentStatus): string {
  switch (status) {
    case 'PROPOSED':
      return 'Chờ xác nhận';
    case 'ACTIVE':
      return 'Đang đồng hành';
    case 'DECLINED':
      return 'Đã từ chối';
    case 'ENDED':
      return 'Đã kết thúc';
    default:
      return status;
  }
}

export function formatConsentPurposeLabel(purpose: ConsentPurpose): string {
  switch (purpose) {
    case 'CORE_SERVICE':
      return 'Dịch vụ cốt lõi';
    case 'AI_VISION':
      return 'Quét ảnh món ăn AI';
    case 'AI_ASSISTANT':
      return 'Trợ lý dinh dưỡng AI';
    case 'COACH_DATA_SHARING':
      return 'Chia sẻ dữ liệu với Huấn luyện viên';
    default:
      return purpose;
  }
}

export function formatDateTimeVi(iso?: string | null): string {
  if (!iso) return '—';
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export async function fetchAdminAssignments(
  accessToken: string,
  query: AdminAssignmentsQuery = {}
): Promise<AdminAssignmentPageResponse> {
  const params = new URLSearchParams();
  if (query.status && query.status !== 'ALL') params.set('status', query.status);
  if (typeof query.coachId === 'number' && query.coachId > 0) {
    params.set('coachId', String(query.coachId));
  }
  if (typeof query.clientId === 'number' && query.clientId > 0) {
    params.set('clientId', String(query.clientId));
  }
  if (typeof query.page === 'number' && query.page >= 0) params.set('page', String(query.page));
  if (typeof query.size === 'number' && query.size > 0) params.set('size', String(query.size));

  const qs = params.toString();
  const url = `${API_BASE}/api/v1/admin/assignments${qs ? `?${qs}` : ''}`;

  const res = await fetch(url, {
    method: 'GET',
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${accessToken}`
    }
  });

  const data = await parseJsonOrThrow<AdminAssignmentPageResponse>(res);
  const items = Array.isArray(data.items) ? data.items : [];
  const totalElements = typeof data.totalElements === 'number' ? data.totalElements : items.length;
  const page = typeof data.page === 'number' ? data.page : (query.page ?? 0);
  const size = typeof data.size === 'number' ? data.size : (query.size ?? 20);
  const totalPages =
    typeof data.totalPages === 'number'
      ? data.totalPages
      : totalElements > 0
        ? Math.ceil(totalElements / Math.max(size, 1))
        : 0;

  return { items, page, size, totalElements, totalPages };
}

export async function proposeAdminAssignment(
  accessToken: string,
  payload: ProposeAssignmentRequest
): Promise<AssignmentResponse> {
  const res = await fetch(`${API_BASE}/api/v1/admin/assignments`, {
    method: 'POST',
    credentials: 'include',
    headers: buildMutatingHeaders(accessToken),
    body: JSON.stringify({
      coachId: payload.coachId,
      clientId: payload.clientId
    })
  });
  return parseJsonOrThrow<AssignmentResponse>(res);
}

export async function endAdminAssignment(
  accessToken: string,
  assignmentId: number,
  payload: EndAssignmentRequest = {}
): Promise<AssignmentResponse> {
  const trimmedReason = payload.reason?.trim();
  const res = await fetch(`${API_BASE}/api/v1/admin/assignments/${assignmentId}/end`, {
    method: 'POST',
    credentials: 'include',
    headers: buildMutatingHeaders(accessToken),
    body: JSON.stringify(trimmedReason ? { reason: trimmedReason } : {})
  });
  return parseJsonOrThrow<AssignmentResponse>(res);
}

export async function fetchClientAssignments(
  accessToken: string
): Promise<ClientAssignmentsResponse> {
  const res = await fetch(`${API_BASE}/api/v1/assignments/me`, {
    method: 'GET',
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${accessToken}`
    }
  });
  const data = await parseJsonOrThrow<ClientAssignmentsResponse>(res);
  return {
    clientBusinessState: data.clientBusinessState ?? 'CLIENT_INDEPENDENT',
    activeAssignment: data.activeAssignment ?? null,
    pendingAssignments: Array.isArray(data.pendingAssignments) ? data.pendingAssignments : [],
    historicalAssignments: Array.isArray(data.historicalAssignments) ? data.historicalAssignments : []
  };
}

export async function acceptClientAssignment(
  accessToken: string,
  assignmentId: number
): Promise<AssignmentResponse> {
  const res = await fetch(`${API_BASE}/api/v1/assignments/${assignmentId}/accept`, {
    method: 'POST',
    credentials: 'include',
    headers: buildMutatingHeaders(accessToken)
  });
  return parseJsonOrThrow<AssignmentResponse>(res);
}

export async function declineClientAssignment(
  accessToken: string,
  assignmentId: number,
  payload: DeclineAssignmentRequest = {}
): Promise<AssignmentResponse> {
  const trimmedReason = payload.reason?.trim();
  const res = await fetch(`${API_BASE}/api/v1/assignments/${assignmentId}/decline`, {
    method: 'POST',
    credentials: 'include',
    headers: buildMutatingHeaders(accessToken),
    body: JSON.stringify(trimmedReason ? { reason: trimmedReason } : {})
  });
  return parseJsonOrThrow<AssignmentResponse>(res);
}

export async function endClientAssignment(
  accessToken: string,
  assignmentId: number,
  payload: EndAssignmentRequest = {}
): Promise<AssignmentResponse> {
  const trimmedReason = payload.reason?.trim();
  const res = await fetch(`${API_BASE}/api/v1/assignments/${assignmentId}/end`, {
    method: 'POST',
    credentials: 'include',
    headers: buildMutatingHeaders(accessToken),
    body: JSON.stringify(trimmedReason ? { reason: trimmedReason } : {})
  });
  return parseJsonOrThrow<AssignmentResponse>(res);
}

export async function updateAssignmentConsent(
  accessToken: string,
  assignmentId: number,
  payload: AssignmentConsentUpdateRequest
): Promise<AssignmentResponse> {
  const res = await fetch(`${API_BASE}/api/v1/assignments/${assignmentId}/consent`, {
    method: 'PUT',
    credentials: 'include',
    headers: buildMutatingHeaders(accessToken),
    body: JSON.stringify({
      granted: payload.granted,
      policyVersion: payload.policyVersion
    })
  });
  return parseJsonOrThrow<AssignmentResponse>(res);
}

export async function fetchClientConsentHistory(
  accessToken: string
): Promise<ConsentHistoryResponse> {
  const res = await fetch(`${API_BASE}/api/v1/privacy/consents`, {
    method: 'GET',
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${accessToken}`
    }
  });
  const data = await parseJsonOrThrow<ConsentHistoryResponse>(res);
  return {
    items: Array.isArray(data.items) ? data.items : []
  };
}

export async function fetchAuthorizedCoachClients(
  accessToken: string
): Promise<AuthorizedCoachClientListResponse> {
  const res = await fetch(`${API_BASE}/api/v1/coach/clients`, {
    method: 'GET',
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${accessToken}`
    }
  });
  const data = await parseJsonOrThrow<AuthorizedCoachClientListResponse>(res);
  const items = Array.isArray(data.items) ? data.items : [];
  const total = typeof data.total === 'number' ? data.total : items.length;
  return { items, total };
}

export async function checkCoachClientAccess(
  accessToken: string,
  clientId: number
): Promise<CoachClientAccessCheckResponse> {
  const res = await fetch(`${API_BASE}/api/v1/coach/clients/${clientId}/access-check`, {
    method: 'GET',
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${accessToken}`
    }
  });
  return parseJsonOrThrow<CoachClientAccessCheckResponse>(res);
}
