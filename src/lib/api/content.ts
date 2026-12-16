import 'server-only';

const apiUrl = process.env.API_INTERNAL_URL;
export async function getPublicContent<T>(type: string): Promise<T[]> { if (!apiUrl) return []; const response = await fetch(`${apiUrl}/api/content/${type}`, { cache: 'no-store' }); if (!response.ok) return []; return response.json() as Promise<T[]>; }
