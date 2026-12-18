import 'server-only';

export interface Project {
  id: string;
  name: string;
  slug: string;
  summary: string;
  description: string;
  category?: string;
  role?: string;
  client?: string;
  year?: number;
  duration?: string;
  startedAt?: string;
  completedAt?: string;
  status: string;
  coverImage?: ProjectImage;
  gallery: ProjectImage[];
  technologies: string[];
  stack: ProjectStack;
  libraries: string[];
  features: string[];
  highlights: string[];
  challenges: string[];
  outcomes: string[];
  metrics: ProjectMetric[];
  githubUrl?: string;
  githubUrls: string[];
  repositoryUrl?: string;
  liveUrl?: string;
  caseStudyUrl?: string;
  featured: boolean;
  published: boolean;
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProjectImage {
  url: string;
  alt: string;
  caption?: string;
}

export interface ProjectStack {
  frontend: string[];
  backend: string[];
  database: string[];
  infrastructure: string[];
  tools: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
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
