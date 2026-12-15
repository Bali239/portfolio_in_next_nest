import Link from 'next/link';
import type { Project } from '@/lib/api/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article className="project">
      <div className="project-topline">
        <span>{(index + 1).toString().padStart(2, '0')}</span>
        {project.featured && <span className="featured">Featured</span>}
      </div>
      <h2>
        <Link href={`/projects/${encodeURIComponent(project.slug)}`}>
          {project.name}
        </Link>
      </h2>
      <p>{project.summary}</p>
      <ul className="technology-list" aria-label={`${project.name} technologies`}>
        {project.technologies.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>
      <Link
        className="project-detail-link"
        href={`/projects/${encodeURIComponent(project.slug)}`}
      >
        View project <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
