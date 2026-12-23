const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000').replace(/\/+$/, '');
const ACCESS_TOKEN_KEY = 'portfolio_access_token';
const REFRESH_TOKEN_KEY = 'portfolio_refresh_token';

export function storeAuthTokens(access: string, refresh: string) {
  localStorage.setItem(ACCESS_TOKEN_KEY, access);
  localStorage.setItem(REFRESH_TOKEN_KEY, refresh);
}

export function clearAuthTokens() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

function accessToken() { return typeof window === 'undefined' ? null : localStorage.getItem(ACCESS_TOKEN_KEY); }
function refreshToken() { return typeof window === 'undefined' ? null : localStorage.getItem(REFRESH_TOKEN_KEY); }

export class ApiError extends Error {
  constructor(message: string, public readonly status: number, public readonly code: string) {
    super(message);
    this.name = 'ApiError';
  }
}

function fallbackMessage(status: number) {
  if (status === 400 || status === 422) return 'Please check the submitted information and try again.';
  if (status === 404) return 'The requested item could not be found.';
  if (status === 429) return 'Too many requests. Wait a moment and try again.';
  if (status >= 500) return 'The server could not complete the request. Try again shortly.';
  return `Request failed (${status}).`;
}

function safeResponseMessage(body: unknown, status: number) {
  if (status === 401) return 'Your session has expired. Sign in again to continue.';
  if (status === 403) return 'You do not have permission to perform this action.';
  if (status >= 500) return fallbackMessage(status);
  if (!body || typeof body !== 'object' || !('message' in body)) return fallbackMessage(status);

  const rawMessage = body.message;
  const message = Array.isArray(rawMessage) ? rawMessage.join('. ') : rawMessage;
  if (typeof message !== 'string') return fallbackMessage(status);
  const normalized = message.replace(/\s+/g, ' ').trim();
  if (!normalized || normalized.length > 240 || /\bat\s+.+:\d+:\d+|stack trace|internal server error/i.test(normalized)) return fallbackMessage(status);
  return normalized;
}

let refreshPromise: Promise<boolean> | null = null;

function refreshAuthTokens() {
  if (refreshPromise) return refreshPromise;
  refreshPromise = (async () => {
    const token = refreshToken();
    if (!token) return false;
    try {
      const response = await fetch(`${API_URL}/api/auth/refresh`, { method: 'POST', headers: { Authorization: `Bearer ${token}` } });
      if (!response.ok) return false;
      const tokens = await response.json() as { access?: string; refresh?: string };
      if (!tokens.access || !tokens.refresh) return false;
      storeAuthTokens(tokens.access, tokens.refresh);
      return true;
    } catch {
      return false;
    }
  })().finally(() => { refreshPromise = null; });
  return refreshPromise;
}

export async function apiRequest<T>(path: string, init: RequestInit = {}, retry = true): Promise<T> {
  const headers = new Headers(init.headers);
  if (!headers.has('Content-Type') && !(init.body instanceof FormData)) headers.set('Content-Type', 'application/json');
  const token = accessToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      headers,
      signal: init.signal ?? AbortSignal.timeout(15000),
    });
  } catch {
    throw new ApiError('Unable to reach the server. Check your connection and try again.', 0, 'NETWORK_ERROR');
  }
  if (response.status === 401 && retry && !path.endsWith('/api/auth/refresh') && !path.endsWith('/api/auth/logout')) {
    if (await refreshAuthTokens()) return apiRequest<T>(path, init, false);
    clearAuthTokens();
    throw new ApiError('Your session has expired. Sign in again to continue.', 401, 'SESSION_EXPIRED');
  }
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const code = response.status === 401 ? 'UNAUTHENTICATED' : response.status === 403 ? 'FORBIDDEN' : 'REQUEST_FAILED';
    throw new ApiError(safeResponseMessage(body, response.status), response.status, code);
  }
  if (response.status === 204) return undefined as T;
  try {
    return await response.json() as T;
  } catch {
    throw new ApiError('The server returned an unreadable response. Try again shortly.', response.status, 'INVALID_RESPONSE');
  }
}

export async function revokeAuthSession() {
  const token = refreshToken();
  if (!token) return;

  let response: Response;
  try {
    response = await fetch(`${API_URL}/api/auth/logout`, { method: 'POST', headers: { Authorization: `Bearer ${token}` } });
  } catch {
    throw new ApiError('Unable to contact the server to revoke this session.', 0, 'NETWORK_ERROR');
  }
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new ApiError(safeResponseMessage(body, response.status), response.status, response.status === 403 ? 'FORBIDDEN' : 'REQUEST_FAILED');
  }
}

export { API_URL };

export function uploadFile(file: File, onProgress?: (percentage: number) => void, retry = true): Promise<{ url: string; provider: string; providerId: string; mimeType?: string; size?: number }> {
  const data = new FormData();
  data.append('file', file);
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open('POST', `${API_URL}/api/admin/uploads`);
    const token = accessToken();
    if (token) request.setRequestHeader('Authorization', `Bearer ${token}`);
    request.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress?.(Math.min(99, Math.round((event.loaded / event.total) * 100)));
    };
    request.onerror = () => reject(new ApiError('Unable to reach the server. Check your connection and try again.', 0, 'NETWORK_ERROR'));
    request.onabort = () => reject(new ApiError('The upload was cancelled.', 0, 'UPLOAD_ABORTED'));
    request.onload = () => {
      let body: unknown;
      try { body = JSON.parse(request.responseText); } catch { body = null; }
      if (request.status === 401 && retry) {
        void refreshAuthTokens().then((refreshed) => {
          if (!refreshed) {
            clearAuthTokens();
            reject(new ApiError('Your session has expired. Sign in again to continue.', 401, 'SESSION_EXPIRED'));
            return;
          }
          uploadFile(file, onProgress, false).then(resolve, reject);
        });
        return;
      }
      if (request.status < 200 || request.status >= 300) {
        const code = request.status === 401 ? 'UNAUTHENTICATED' : request.status === 403 ? 'FORBIDDEN' : 'UPLOAD_FAILED';
        reject(new ApiError(safeResponseMessage(body, request.status), request.status, code));
        return;
      }
      if (!body || typeof body !== 'object' || !('url' in body) || typeof body.url !== 'string') {
        reject(new ApiError('The server returned an unreadable upload response. Try again shortly.', request.status, 'INVALID_RESPONSE'));
        return;
      }
      onProgress?.(100);
      resolve(body as { url: string; provider: string; providerId: string; mimeType?: string; size?: number });
    };
    request.send(data);
  });
}
