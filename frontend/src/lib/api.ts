import type { ApiResponse, ApiValidationError, HealthStatus } from '@/types';

const DEFAULT_API_URL = 'http://localhost:5000/api';

function getApiBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_API_URL?.trim();
  const baseUrl = configured && configured.length > 0 ? configured : DEFAULT_API_URL;
  return baseUrl.replace(/\/+$/, '');
}

export class ApiClientError extends Error {
  public readonly status: number;
  public readonly errors?: ApiValidationError[];

  constructor(message: string, status: number, errors?: ApiValidationError[]) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.errors = errors;
  }
}

export async function apiFetch<T>(endpoint: string, init?: RequestInit): Promise<T> {
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = `${getApiBaseUrl()}${normalizedEndpoint}`;

  const headers = new Headers(init?.headers);
  if (init?.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  let response: Response;
  try {
    response = await fetch(url, {
      ...init,
      headers,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Network request failed';
    throw new ApiClientError(message, 0);
  }

  let payload: ApiResponse<T> | null = null;
  try {
    payload = (await response.json()) as ApiResponse<T>;
  } catch {
    throw new ApiClientError('Invalid response format from API', response.status);
  }

  if (!response.ok || !payload.success || payload.data === undefined) {
    throw new ApiClientError(
      payload.message ?? `Request failed with status ${String(response.status)}`,
      response.status,
      payload.errors
    );
  }

  return payload.data;
}

export async function getApiHealth(): Promise<HealthStatus> {
  return apiFetch<HealthStatus>('/health', {
    method: 'GET',
    cache: 'no-store',
  });
}
