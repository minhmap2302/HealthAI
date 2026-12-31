export type ConsentPurpose = 'CORE_SERVICE' | 'AI_VISION' | 'AI_ASSISTANT' | 'COACH_DATA_SHARING';

export interface ConsentSummary {
  purpose: ConsentPurpose;
  policyVersion: string;
  granted: boolean;
  recordedAt: string;
}

export type UserRole = 'ADMIN' | 'COACH' | 'CLIENT';

export type AccountStatus = 'ACTIVE' | 'INVITED' | 'SUSPENDED' | 'DELETION_PENDING' | 'DELETED';

export type ClientBusinessState = 'CLIENT_INDEPENDENT' | 'CLIENT_ASSIGNED';

export type AgeBand = 'ADULT_18_PLUS' | 'UNDER_18_SYNTHETIC_DEMO' | 'UNKNOWN_RESTRICTED';

export interface EligibilityCapabilities {
  adultHealthCalculator: boolean;
  weightLossGoal: boolean;
  neutralNutritionLog: boolean;
  aiVisionScan: boolean;
  aiCompanion: boolean;
  guardianWorkflow: boolean;
}

export interface AgeEligibilitySummary {
  ageBand: AgeBand;
  isSyntheticDemo: boolean;
  policyVersion: string;
  capabilities: EligibilityCapabilities;
}

export const FAIL_CLOSED_ELIGIBILITY: AgeEligibilitySummary = Object.freeze({
  ageBand: 'UNKNOWN_RESTRICTED',
  isSyntheticDemo: false,
  policyVersion: 'cr2-v1',
  capabilities: Object.freeze({
    adultHealthCalculator: false,
    weightLossGoal: false,
    neutralNutritionLog: false,
    aiVisionScan: false,
    aiCompanion: false,
    guardianWorkflow: false
  })
});

const KNOWN_AGE_BANDS: ReadonlySet<string> = new Set<AgeBand>([
  'ADULT_18_PLUS',
  'UNDER_18_SYNTHETIC_DEMO',
  'UNKNOWN_RESTRICTED'
]);

const KNOWN_ROLES: ReadonlySet<string> = new Set<UserRole>(['ADMIN', 'COACH', 'CLIENT']);

export function resolveUserRole(user?: Pick<UserSummary, 'role'> | null): UserRole {
  const candidate = user?.role;
  if (typeof candidate === 'string' && KNOWN_ROLES.has(candidate)) {
    return candidate as UserRole;
  }
  return 'CLIENT';
}

export function getHomeRouteForRole(role: UserRole): string {
  switch (role) {
    case 'ADMIN':
      return '/admin/users';
    case 'COACH':
      return '/coach';
    case 'CLIENT':
    default:
      return '/dashboard';
  }
}

export function resolveFailClosedEligibility(
  summary?: Partial<AgeEligibilitySummary> | null
): AgeEligibilitySummary {
  if (!summary || typeof summary !== 'object') {
    return FAIL_CLOSED_ELIGIBILITY;
  }
  const ageBand = summary.ageBand;
  if (typeof ageBand !== 'string' || !KNOWN_AGE_BANDS.has(ageBand) || ageBand === 'UNKNOWN_RESTRICTED') {
    return FAIL_CLOSED_ELIGIBILITY;
  }
  const caps = summary.capabilities;
  if (!caps || typeof caps !== 'object') {
    return FAIL_CLOSED_ELIGIBILITY;
  }
  return {
    ageBand: ageBand as AgeBand,
    isSyntheticDemo: summary.isSyntheticDemo === true,
    policyVersion: typeof summary.policyVersion === 'string' && summary.policyVersion.length > 0
      ? summary.policyVersion
      : 'cr2-v1',
    capabilities: {
      adultHealthCalculator: caps.adultHealthCalculator === true,
      weightLossGoal: caps.weightLossGoal === true,
      neutralNutritionLog: caps.neutralNutritionLog === true,
      aiVisionScan: caps.aiVisionScan === true,
      aiCompanion: caps.aiCompanion === true,
      guardianWorkflow: caps.guardianWorkflow === true
    }
  };
}

export interface UserSummary {
  id: number;
  email: string;
  displayName?: string | null;
  role?: UserRole;
  accountStatus: AccountStatus;
  ageConfirmed18Plus: boolean;
  mustChangePassword?: boolean;
  clientBusinessState?: ClientBusinessState | null;
  consents: ConsentSummary[];
  eligibility?: AgeEligibilitySummary;
}

export interface AuthResponse {
  accessToken: string;
  tokenType: string;
  expiresInSeconds: number;
  user: UserSummary;
  proposedAssignmentId?: number | null;
}

export interface RegisterPayload {
  email: string;
  password: string;
  displayName?: string;
  birthDate: string;
  ageConfirmed18Plus: boolean;
  coreConsentGranted: boolean;
  aiVisionConsentGranted: boolean;
  policyVersion?: string;
  referralToken?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface ActivateCoachInvitePayload {
  token: string;
  password: string;
  displayName?: string;
  birthDate: string;
  nonMedicalScopeAcknowledged: boolean;
}

export interface ActivateCoachInviteResponse {
  accessToken?: string;
  tokenType?: string;
  expiresInSeconds?: number;
  user?: UserSummary;
  userId?: number;
  email?: string;
  role?: UserRole;
  accountStatus?: AccountStatus;
  messageVi?: string;
}

export interface ProblemDetailPayload {
  status?: number;
  errorCode?: string;
  requestId?: string;
  messageVi?: string;
  fieldErrors?: Record<string, string>;
}

export class ApiProblemError extends Error {
  readonly status: number;
  readonly errorCode: string;
  readonly messageVi: string;
  readonly fieldErrors: Record<string, string>;

  constructor(status: number, payload: ProblemDetailPayload) {
    super(payload.messageVi ?? payload.errorCode ?? `HTTP_${status}`);
    this.status = status;
    this.errorCode = payload.errorCode ?? `HTTP_${status}`;
    this.messageVi = payload.messageVi ?? defaultVietnameseErrorForStatus(status);
    this.fieldErrors = payload.fieldErrors ?? {};
  }
}

function defaultVietnameseErrorForStatus(status: number): string {
  if (status === 401) {
    return 'Phiên đăng nhập đã hết hạn hoặc không hợp lệ. Vui lòng đăng nhập lại.';
  }
  if (status === 403) {
    return 'Bạn không có quyền thực hiện thao tác này hoặc tài khoản đang bị tạm khóa.';
  }
  if (status === 410) {
    return 'Mã kích hoạt đã hết hạn hoặc đã được sử dụng.';
  }
  if (status >= 500) {
    return 'Không thể kết nối máy chủ dịch vụ — vui lòng kiểm tra lại kết nối và thử lại sau.';
  }
  return 'Có lỗi xảy ra. Vui lòng kiểm tra thông tin và thử lại.';
}

export function isSessionRevokedError(err: unknown): boolean {
  if (!(err instanceof ApiProblemError)) return false;
  if (err.status === 401) return true;
  if (err.status === 403) {
    return /SUSPEND|REVOK|INACTIVE|DISABLED/i.test(err.errorCode);
  }
  return false;
}

export function isAccountSuspendedError(err: unknown): boolean {
  if (!(err instanceof ApiProblemError)) return false;
  if (err.status !== 401 && err.status !== 403) return false;
  return /SUSPEND/i.test(err.errorCode) || /tạm khóa|bị khóa/i.test(err.messageVi);
}

export const API_BASE = import.meta.env.VITE_API_BASE_URL ?? '';

export function readCsrfTokenFromCookie(): string | null {
  if (typeof document === 'undefined' || !document.cookie) return null;
  const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

export function buildMutatingHeaders(accessToken?: string | null): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  };
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }
  const csrf = readCsrfTokenFromCookie();
  if (csrf) {
    headers['X-XSRF-TOKEN'] = csrf;
  }
  return headers;
}

export async function parseJsonOrThrow<T>(response: Response): Promise<T> {
  if (response.ok) {
    if (response.status === 204) {
      return undefined as T;
    }
    return (await response.json()) as T;
  }
  let payload: ProblemDetailPayload = {};
  try {
    payload = (await response.json()) as ProblemDetailPayload;
  } catch {
    payload = {};
  }
  throw new ApiProblemError(response.status, payload);
}

export async function registerUser(payload: RegisterPayload): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE}/api/v1/auth/register`, {
    method: 'POST',
    credentials: 'include',
    headers: buildMutatingHeaders(),
    body: JSON.stringify(payload)
  });
  return parseJsonOrThrow<AuthResponse>(res);
}

export async function loginUser(payload: LoginPayload): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE}/api/v1/auth/login`, {
    method: 'POST',
    credentials: 'include',
    headers: buildMutatingHeaders(),
    body: JSON.stringify(payload)
  });
  return parseJsonOrThrow<AuthResponse>(res);
}

export async function activateCoachInvite(
  payload: ActivateCoachInvitePayload
): Promise<ActivateCoachInviteResponse> {
  const res = await fetch(`${API_BASE}/api/v1/auth/activate-invite`, {
    method: 'POST',
    credentials: 'include',
    headers: buildMutatingHeaders(),
    body: JSON.stringify(payload)
  });
  return parseJsonOrThrow<ActivateCoachInviteResponse>(res);
}

let inFlightRefresh: Promise<AuthResponse> | null = null;

export function refreshSession(): Promise<AuthResponse> {
  if (!inFlightRefresh) {
    const csrf = readCsrfTokenFromCookie();
    const headers: Record<string, string> = { Accept: 'application/json' };
    if (csrf) {
      headers['X-XSRF-TOKEN'] = csrf;
    }
    inFlightRefresh = fetch(`${API_BASE}/api/v1/auth/refresh`, {
      method: 'POST',
      credentials: 'include',
      headers
    })
      .then((res) => parseJsonOrThrow<AuthResponse>(res))
      .finally(() => {
        inFlightRefresh = null;
      });
  }
  return inFlightRefresh;
}

export async function logoutUser(): Promise<void> {
  const csrf = readCsrfTokenFromCookie();
  const headers: Record<string, string> = {};
  if (csrf) {
    headers['X-XSRF-TOKEN'] = csrf;
  }
  await fetch(`${API_BASE}/api/v1/auth/logout`, {
    method: 'POST',
    credentials: 'include',
    headers
  });
}

export async function fetchCurrentUser(accessToken: string): Promise<UserSummary> {
  const res = await fetch(`${API_BASE}/api/v1/auth/me`, {
    method: 'GET',
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${accessToken}`
    }
  });
  return parseJsonOrThrow<UserSummary>(res);
}
