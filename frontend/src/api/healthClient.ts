export interface HealthStatusResponse {
  status: string;
  service: string;
  aiMode: string;
  f09Status: string;
  v1Scope: string;
  timestamp: string;
}

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? '';

export async function fetchBackendHealth(): Promise<HealthStatusResponse> {
  const response = await fetch(`${API_BASE}/api/v1/health`, {
    method: 'GET',
    headers: { Accept: 'application/json' }
  });
  if (!response.ok) {
    throw new Error(`HTTP_${response.status}`);
  }
  return (await response.json()) as HealthStatusResponse;
}
