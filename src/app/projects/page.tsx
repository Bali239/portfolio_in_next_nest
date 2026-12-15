import Link from 'next/link';
import { ProjectCard } from '@/features/projects/components/ProjectCard';
import { SiteNav } from '@/components/layout/SiteNav';
import { getProjects } from '@/lib/api/projects';

export const dynamic = 'force-dynamic';

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <main className="shell">
      <SiteNav />

      <section className="projects-page" aria-labelledby="projects-title">
        <div className="projects-page-heading">
          <p className="eyebrow" data-motion="eyebrow">Project archive</p>
          <h1 className="page-title" id="projects-title" data-motion="title">Selected projects</h1>
          <p className="page-intro" data-motion="copy">
            A collection of products and experiments I&apos;ve designed and built.
          </p>
        </div>

        <div className="section-heading">
          <p className="eyebrow" data-reveal>All work</p>
          <p className="project-count">
            {projects.length.toString().padStart(2, '0')} projects
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="empty-state">
            <h2>No projects published yet.</h2>
            <p>New work will appear here when it is added to the database.</p>
            <Link className="text-link" href="/">
              Back to home <span aria-hidden="true">→</span>
            </Link>
          </div>
        ) : (
          <div className="project-grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
