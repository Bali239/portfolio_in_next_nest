import { getProjects } from '@/lib/api/projects';
import { ProjectCard } from '@/features/projects/components/ProjectCard';
import { SiteNav } from '@/components/layout/SiteNav';
import Link from 'next/link';
import Image from 'next/image';

export const dynamic = 'force-dynamic';

export default async function Home() {
  let projects;

  try {
    projects = await getProjects();
  } catch {
    return (
      <main className="shell">
        <SiteNav />
        <section className="status-panel" aria-live="polite">
          <p className="eyebrow">Portfolio API</p>
          <h1>Projects are temporarily unavailable.</h1>
          <p>The database-backed API could not be reached.</p>
        </section>
      </main>
    );
  }

  return (
    <main className="shell">
      <SiteNav />

      <section className="hero" id="top" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow" data-motion="eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            Full-stack AI engineer
          </p>
          <h1 className="hero-title" id="home-title" data-motion="title">
            <span className="hero-title-line">Building</span>
            <span className="hero-title-line hero-title-muted">digital</span>
            <span className="hero-title-line">experiences<span className="accent">.</span></span>
          </h1>
          <p className="intro" data-motion="copy">
            I&apos;m Bilal, a Software Engineering graduate creating modern
            websites, full-stack products, and thoughtful AI-powered solutions.
          </p>
          <div className="hero-actions" data-motion="cta">
            <Link className="button button-primary" href="/projects">
              Explore my work <span aria-hidden="true">↗</span>
            </Link>
            <span className="hero-location">Full stack · Available for opportunities</span>
          </div>
        </div>

        <div className="hero-visual" data-motion="portrait">
          <div className="hero-halo" data-spin aria-hidden="true" />
          <div className="hero-portrait" data-float>
            <Image
              src="/images/profile.png"
              alt="Portrait of Bilal inside an orange circular frame"
              fill
              priority
              sizes="(max-width: 760px) 85vw, 48vw"
              className="hero-image"
            />
          </div>
          <div className="portrait-caption">
            <span>Bilal · Software Engineer</span>
            <span>01 / 01</span>
          </div>
        </div>
      </section>

      <section className="hero-signature" aria-label="Portfolio of Bilal">
        <p data-reveal>Independent developer · building for the web</p>
        <h2 data-reveal>Bilal<span>.</span></h2>
        <Link className="signature-stamp" href="/about" aria-label="Learn more about Bilal">
          <span>More</span>
          <span>about me</span>
          <span aria-hidden="true">↘</span>
        </Link>
      </section>

      <section className="work-section" id="work" aria-labelledby="work-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow" data-reveal>Selected work</p>
            <h2 className="section-title" id="work-title" data-reveal>
              Projects with a purpose<span className="accent">.</span>
            </h2>
          </div>
          <div className="project-heading-actions">
            <p className="project-count">{projects.length.toString().padStart(2, '0')} projects</p>
            <Link className="text-link" href="/projects">View all <span aria-hidden="true">↗</span></Link>
          </div>
        </div>

        {projects.length === 0 ? (
          <div className="empty-state">
            <h2>No projects published yet.</h2>
            <p>New work will appear here when it is added to the database.</p>
          </div>
        ) : (
          <div className="project-grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}
        <Link className="all-projects-link" href="/projects">
          Explore the complete project archive <span aria-hidden="true">↗</span>
        </Link>
      </section>

    </main>
  );
}
