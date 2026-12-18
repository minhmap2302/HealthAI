export interface ConsentSummary {
  purpose: 'CORE_SERVICE' | 'AI_VISION' | 'AI_ASSISTANT';
  policyVersion: string;
  granted: boolean;
  recordedAt: string;
}

export interface UserSummary {
  id: number;
  email: string;
  accountStatus: 'ACTIVE' | 'DELETION_PENDING' | 'DELETED';
  ageConfirmed18Plus: boolean;
  consents: ConsentSummary[];
}

export interface AuthResponse {
  accessToken: string;
  tokenType: string;
  expiresInSeconds: number;
  user: UserSummary;
}

export interface RegisterPayload {
  email: string;
  password: string;
  birthDate: string;
  ageConfirmed18Plus: boolean;
  coreConsentGranted: boolean;
  aiVisionConsentGranted: boolean;
  policyVersion?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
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
    this.messageVi = payload.messageVi ?? 'Có lỗi xảy ra. Vui lòng thử lại.';
    this.fieldErrors = payload.fieldErrors ?? {};
  }
}

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? '';

async function parseJsonOrThrow<T>(response: Response): Promise<T> {
  if (response.ok) {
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
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload)
  });
  return parseJsonOrThrow<AuthResponse>(res);
}

export async function loginUser(payload: LoginPayload): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE}/api/v1/auth/login`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload)
  });
  return parseJsonOrThrow<AuthResponse>(res);
}

let inFlightRefresh: Promise<AuthResponse> | null = null;

export function refreshSession(): Promise<AuthResponse> {
  if (!inFlightRefresh) {
    inFlightRefresh = fetch(`${API_BASE}/api/v1/auth/refresh`, {
      method: 'POST',
      credentials: 'include',
      headers: { Accept: 'application/json' }
    })
      .then((res) => parseJsonOrThrow<AuthResponse>(res))
      .finally(() => {
        inFlightRefresh = null;
      });
  }
  return inFlightRefresh;
}

export async function logoutUser(): Promise<void> {
  await fetch(`${API_BASE}/api/v1/auth/logout`, {
    method: 'POST',
    credentials: 'include'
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
