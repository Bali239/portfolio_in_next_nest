import 'server-only';

export interface Project {
  id: string;
  name: string;
  slug?: string;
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
  projectTypes: string[];
  featured: boolean;
  publicationStatus: string;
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
  links: ProjectLink[];
  architecture: { overview: string; diagramUrl?: string; diagramAlt?: string; frontend: string; backend: string; database: string; integrations: string; decisions: string };
  problemSolution: { problemStatement?: string; proposedSolution?: string; targetAudience?: string; whyBuilt?: string };
  projectOutcomes: string;
  achievements: string;
  lessonsLearned: string;
  featureDetails: ProjectFeature[];
  challengeDetails: ProjectChallenge[];
  futureImprovements: ProjectImprovement[];
  githubUrl?: string;
  githubUrls: string[];
  repositoryUrl?: string;
  liveUrl?: string;
  caseStudyUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProjectImage {
  url: string;
  alt: string;
  caption?: string;
  order?: number;
}

export interface ProjectStack {
  frontend: string[];
  backend: string[];
  database: string[];
  aiMl: string[];
  infrastructure: string[];
  tools: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
  description?: string;
}

export interface ProjectLink { label: string; url: string; type: string }
export interface ProjectFeature { title: string; description: string; icon?: string }
export interface ProjectChallenge { title: string; problem: string; solution: string; technicalExplanation?: string }
export interface ProjectImprovement { title: string; description: string; priority?: string }

function getApiUrl() {
  const raw = process.env.API_INTERNAL_URL || process.env.NEXT_PUBLIC_API_URL;
  if (!raw) {
    throw new Error('API_INTERNAL_URL or NEXT_PUBLIC_API_URL is not configured');
  }
  return raw.replace(/\/+$/, '');
}

export async function getProjects(): Promise<Project[]> {
  const apiUrl = getApiUrl();

  const response = await fetch(`${apiUrl}/api/projects`, {
    cache: 'no-store',
    signal: AbortSignal.timeout(5000),
  });

  if (!response.ok) {
    throw new Error(`Projects API returned ${response.status}`);
  }

  return (await response.json()) as Project[];
}

export async function getProjectById(id: string): Promise<Project | null> {
  const apiUrl = getApiUrl();

  const response = await fetch(
    `${apiUrl}/api/projects/${encodeURIComponent(id)}`,
    {
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    },
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Project API returned ${response.status}`);
  }

  return (await response.json()) as Project;
}
