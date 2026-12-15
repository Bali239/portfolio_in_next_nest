import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteNav } from '@/components/layout/SiteNav';
import { getProjectBySlug } from '@/lib/api/projects';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: 'Project not found | Developer Portfolio' };
  }

  return {
    title: `${project.name} | Developer Portfolio`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="shell">
      <SiteNav />

      <article className="project-detail">
        <Link className="text-link back-link" href="/projects" data-motion="eyebrow">
          <span aria-hidden="true">←</span> All projects
        </Link>

        <div className="project-detail-heading">
          <p className="eyebrow" data-motion="eyebrow">
            {project.featured ? 'Featured project' : 'Project'}
          </p>
          <h1 className="page-title" data-motion="title">{project.name}</h1>
          <p className="project-detail-summary" data-motion="copy">{project.summary}</p>
        </div>

        <div className="project-detail-content" data-reveal>
          <section aria-labelledby="project-overview">
            <h2 id="project-overview" className="eyebrow">
              Overview
            </h2>
            <p>{project.description || project.summary}</p>
          </section>

          <section aria-labelledby="project-technologies">
            <h2 id="project-technologies" className="eyebrow">
              Technologies
            </h2>
            <ul className="technology-list">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </section>
        </div>

        {(project.liveUrl || project.repositoryUrl) && (
          <div className="project-actions" data-reveal>
            {project.liveUrl && (
              <a
                className="text-link"
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
              >
                Visit live project <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.repositoryUrl && (
              <a
                className="text-link"
                href={project.repositoryUrl}
                target="_blank"
                rel="noreferrer"
              >
                View source code <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        )}
      </article>
    </main>
  );
}
