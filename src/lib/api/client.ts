const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000';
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

export async function apiRequest<T>(path: string, init: RequestInit = {}, retry = true): Promise<T> {
  const headers = new Headers(init.headers);
  if (!headers.has('Content-Type') && !(init.body instanceof FormData)) headers.set('Content-Type', 'application/json');
  const token = accessToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);
  const response = await fetch(`${API_URL}${path}`, { ...init, headers });
  if (response.status === 401 && retry && !path.includes('/auth/')) {
    const refresh = refreshToken();
    const refreshed = refresh ? await fetch(`${API_URL}/api/auth/refresh`, { method: 'POST', headers: { Authorization: `Bearer ${refresh}` } }) : null;
    if (refreshed?.ok) { const tokens = await refreshed.json() as { access: string; refresh: string }; storeAuthTokens(tokens.access, tokens.refresh); return apiRequest<T>(path, init, false); }
    clearAuthTokens();
  }
  if (!response.ok) { const body = await response.json().catch(() => null); throw new Error(body?.message ?? `Request failed (${response.status})`); }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export { API_URL };

export async function uploadFile(file: File) {
  const data = new FormData();
  data.append('file', file);
  const headers = new Headers(); const token = accessToken(); if (token) headers.set('Authorization', `Bearer ${token}`);
  const response = await fetch(`${API_URL}/api/admin/uploads`, { method: 'POST', headers, body: data });
  if (!response.ok) { const body = await response.json().catch(() => null); throw new Error(body?.message ?? 'Upload failed'); }
  return response.json() as Promise<{ url: string; provider: string; providerId: string }>;
}
