import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteNav } from '@/components/layout/SiteNav';

export const metadata: Metadata = {
  title: 'About | Developer Portfolio',
  description:
    'Learn about Bilal, a Software Engineering graduate and Full Stack AI Engineer.',
};

const focusAreas = [
  {
    number: '01',
    title: 'Frontend',
    description: 'Building modern, responsive interfaces with React and Next.js.',
  },
  {
    number: '02',
    title: 'Backend',
    description: 'Creating APIs and application services with NestJS and Node.js.',
  },
  {
    number: '03',
    title: 'AI & data',
    description: 'Exploring AI-powered solutions and working with MongoDB.',
  },
];

export default function AboutPage() {
  return (
    <main className="shell">
      <SiteNav />

      <article className="about-page">
        <header className="about-intro">
          <p className="eyebrow" data-motion="eyebrow">A little about me</p>
          <h1 className="page-title" data-motion="title">
            Engineering useful things, from the interface to the API.
          </h1>
          <p className="about-lead" data-motion="copy">
            I&apos;m Bilal, a Software Engineering graduate and Full Stack AI
            Engineer. I enjoy turning ideas into modern websites, web
            applications, and AI-powered solutions.
          </p>
        </header>

        <section className="about-story" aria-labelledby="about-story-title" data-reveal>
          <h2 id="about-story-title" className="eyebrow">
            How I work
          </h2>
          <div>
            <p>
              I work across the stack, using React and Next.js to build the
              experience people use, and NestJS and Node.js to build the APIs
              behind it. I also work with MongoDB and continue to explore ways
              AI can make products more useful.
            </p>
            <p>
              I&apos;m always learning, improving my craft, and looking for
              opportunities to build thoughtful software with a team.
            </p>
          </div>
        </section>

        <section className="about-focus" aria-labelledby="about-focus-title">
          <div className="section-heading">
            <h2 id="about-focus-title" className="eyebrow">
              Areas of focus
            </h2>
            <p className="project-count">Full stack</p>
          </div>
          <div className="about-focus-grid">
            {focusAreas.map((area) => (
              <article className="about-focus-card" key={area.number} data-reveal>
                <span className="about-focus-number">{area.number}</span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            ))}
          </div>
        </section>

        <footer className="about-cta" data-reveal>
          <div>
            <p className="eyebrow">Want to see what I build?</p>
            <p className="about-cta-copy">Explore the projects I&apos;ve worked on.</p>
          </div>
          <Link className="text-link" href="/projects">
            Browse projects <span aria-hidden="true">→</span>
          </Link>
        </footer>
      </article>
    </main>
  );
}
