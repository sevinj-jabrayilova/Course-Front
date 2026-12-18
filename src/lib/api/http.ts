import type { ZodType } from 'zod';
import { az } from '@/i18n/az';

export class ApiError extends Error {
  public readonly status: number;
  public readonly code: string;

  constructor(message: string, status: number, code = 'API_ERROR') {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

const SESSION_TOKEN_STORAGE_KEY = 'reviewlab_session_token';

function readStoredToken(): string | null {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    return window.localStorage.getItem(SESSION_TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export async function requestJson<T>(
  url: string,
  schema: ZodType<T>,
  init?: RequestInit
): Promise<T> {
  const token = readStoredToken();
  const headers = new Headers(init?.headers);
  if (!headers.has('Content-Type') && init?.body) {
    headers.set('Content-Type', 'application/json');
  }
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  let response: Response;
  try {
    response = await fetch(url, {
      ...init,
      headers,
    });
  } catch {
    throw new ApiError(az.errors.network, 0, 'NETWORK_ERROR');
  }

  if (!response.ok) {
    let errorMessage: string = az.common.errorDescription;
    if (response.status === 404) {
      errorMessage = az.errors.notFound;
    } else if (response.status === 401) {
      errorMessage = az.errors.unauthorized;
    }

    try {
      const errBody: unknown = await response.json();
      if (
        typeof errBody === 'object' &&
        errBody !== null &&
        'message' in errBody &&
        typeof (errBody as { message: unknown }).message === 'string'
      ) {
        errorMessage = (errBody as { message: string }).message;
      }
    } catch {
      // Ignore non-JSON error payloads
    }

    throw new ApiError(errorMessage, response.status, `HTTP_${response.status}`);
  }

  const rawData: unknown = await response.json();
  const parsed = schema.safeParse(rawData);

  if (!parsed.success) {
    throw new ApiError(az.errors.validation, 500, 'SCHEMA_VALIDATION_ERROR');
  }

  return parsed.data;
}
