import 'server-only';

const rawApiUrl = process.env.API_INTERNAL_URL || process.env.NEXT_PUBLIC_API_URL;
const apiUrl = rawApiUrl?.replace(/\/+$/, '');

export async function getPublicContent<T>(type: string): Promise<T[]> {
	if (!apiUrl) throw new Error('API_INTERNAL_URL or NEXT_PUBLIC_API_URL is not configured');
	const response = await fetch(`${apiUrl}/api/content/${type}`, {
		cache: 'no-store',
		signal: AbortSignal.timeout(5000),
	});
	if (!response.ok) throw new Error(`Content API returned ${response.status}`);
	return response.json() as Promise<T[]>;
}
