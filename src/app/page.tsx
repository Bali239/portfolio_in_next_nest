import { getProjects } from '@/lib/api/projects';
import { InteractiveAvatar } from '@/features/avatar/components/InteractiveAvatar';

export const dynamic = 'force-dynamic';

export default async function Home() {
  let projects;

  try {
    projects = await getProjects();
  } catch {
    return (
      <main className="shell">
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
      <nav className="nav" aria-label="Primary navigation">
        <a className="wordmark" href="#top" aria-label="Portfolio home">B<span>.</span></a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Full-stack AI engineer</p>
          <h1>Hi, I&apos;m Bilal!</h1>
          <p className="intro">
            I&apos;m a Software Engineering graduate and a Full Stack AI Engineer.
            I love building modern websites, web applications, and AI-powered
            solutions. I work with technologies like React, Next.js, NestJS,
            Node.js, and MongoDB. I&apos;m always learning new things and improving
            my skills. Feel free to explore my projects and get to know my work.
            Thanks for visiting!
          </p>
          <a className="text-link" href="#work">View selected work <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero-model">
          <InteractiveAvatar />
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading">
          <p className="eyebrow">Selected work</p>
          <p className="project-count">{projects.length.toString().padStart(2, '0')} projects</p>
        </div>

        {projects.length === 0 ? (
          <div className="empty-state">
            <h2>No projects published yet.</h2>
            <p>New work will appear here when it is added to the database.</p>
          </div>
        ) : (
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project" key={project.id}>
                <div className="project-topline">
                  <span>{(index + 1).toString().padStart(2, '0')}</span>
                  {project.featured && <span className="featured">Featured</span>}
                </div>
                <h2>{project.name}</h2>
                <p>{project.summary}</p>
                <ul className="technology-list" aria-label="Technologies">
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer id="about">
        <p className="eyebrow">Available for opportunities</p>
        <p>Currently building a portfolio with an agile frontend and API.</p>
      </footer>
    </main>
  );
}
