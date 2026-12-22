export interface ConsentSummary {
  purpose: 'CORE_SERVICE' | 'AI_VISION' | 'AI_ASSISTANT';
  policyVersion: string;
  granted: boolean;
  recordedAt: string;
}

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
  accountStatus: 'ACTIVE' | 'DELETION_PENDING' | 'DELETED';
  ageConfirmed18Plus: boolean;
  consents: ConsentSummary[];
  eligibility?: AgeEligibilitySummary;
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
