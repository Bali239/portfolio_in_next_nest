import 'server-only';

export interface Project {
  id: string;
  name: string;
  slug: string;
  summary: string;
  description: string;
  technologies: string[];
  repositoryUrl?: string;
  liveUrl?: string;
  featured: boolean;
  published: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export async function getProjects(): Promise<Project[]> {
  const apiUrl = process.env.API_INTERNAL_URL;

  if (!apiUrl) {
    throw new Error('API_INTERNAL_URL is not configured');
  }

  const response = await fetch(`${apiUrl}/api/projects`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Projects API returned ${response.status}`);
  }

  return (await response.json()) as Project[];
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const apiUrl = process.env.API_INTERNAL_URL;

  if (!apiUrl) {
    throw new Error('API_INTERNAL_URL is not configured');
  }

  const response = await fetch(
    `${apiUrl}/api/projects/${encodeURIComponent(slug)}`,
    { cache: 'no-store' },
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Project API returned ${response.status}`);
  }

  return (await response.json()) as Project;
}
