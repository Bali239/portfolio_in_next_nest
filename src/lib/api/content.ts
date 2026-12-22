import 'server-only';

const apiUrl = process.env.API_INTERNAL_URL;
export async function getPublicContent<T>(type: string): Promise<T[]> {
	if (!apiUrl) throw new Error('API_INTERNAL_URL is not configured');
	const response = await fetch(`${apiUrl}/api/content/${type}`, { cache: 'no-store' });
	if (!response.ok) throw new Error(`Content API returned ${response.status}`);
	return response.json() as Promise<T[]>;
}
