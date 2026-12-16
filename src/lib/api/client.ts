const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000';

export async function apiRequest<T>(path: string, init: RequestInit = {}, retry = true): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, { ...init, credentials: 'include', headers: { 'Content-Type': 'application/json', ...init.headers } });
  if (response.status === 401 && retry && !path.includes('/auth/')) { const refreshed = await fetch(`${API_URL}/api/auth/refresh`, { credentials: 'include' }); if (refreshed.ok) return apiRequest<T>(path, init, false); }
  if (!response.ok) { const body = await response.json().catch(() => null); throw new Error(body?.message ?? `Request failed (${response.status})`); }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export { API_URL };

export async function uploadFile(file: File) {
  const data = new FormData();
  data.append('file', file);
  const response = await fetch(`${API_URL}/api/admin/uploads`, { method: 'POST', credentials: 'include', body: data });
  if (!response.ok) { const body = await response.json().catch(() => null); throw new Error(body?.message ?? 'Upload failed'); }
  return response.json() as Promise<{ url: string; provider: string; providerId: string }>;
}
