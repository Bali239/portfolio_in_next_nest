
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import { SiteNav } from '@/components/layout/SiteNav';
import { ProjectCard } from '@/features/projects/components/ProjectCard';
import { getProjects } from '@/lib/api/projects';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Selected Work | Muhammad Bilal',
  description:
    'Explore selected software development projects, products, and experiments by Muhammad Bilal.',
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  const projectCount = projects.length.toString().padStart(2, '0');

  return (
    <main id="main-content" className="min-h-screen">
      <div className="about-container">
        <SiteNav />
      </div>

      <article className="about-container">
        <section
          className="pb-24 pt-[clamp(64px,10vw,132px)] max-[760px]:pb-16 max-[760px]:pt-16"
          aria-labelledby="projects-title"
        >
          {/* Page introduction */}
          <header className="mb-16 max-w-[1000px] max-[760px]:mb-12">
            <p
              className="mb-6 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#f06445]"
              data-motion="eyebrow"
            >
              Selected work / 01
            </p>

            <h1
              id="projects-title"
              className="m-0 max-w-[950px] text-[clamp(58px,10vw,132px)] font-extrabold leading-[0.84] tracking-[-0.09em] max-[760px]:text-[clamp(54px,14vw,88px)]"
              data-motion="title"
            >
              Things I&apos;ve
              <br />
              <span className="text-[#f06445]">built.</span>
            </h1>

            <div className="mt-9 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-8 max-[600px]:grid-cols-1 max-[600px]:gap-5">
              <p
                className="mb-0 max-w-[570px] text-[14px] leading-[1.9] text-[#aaa7a1] sm:text-[15px]"
                data-motion="copy"
              >
                A collection of products, applications, and experiments shaped
                by curiosity, problem-solving, and a passion for building
                useful digital experiences.
              </p>

              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#85837f]">
                Portfolio / 2026
              </span>
            </div>
          </header>

          {/* Project collection heading */}
          <div
            className="flex min-h-[54px] items-center justify-between gap-4 border-y border-[rgba(244,242,238,0.16)]"
            data-reveal
          >
            <div className="flex items-center gap-3">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#f06445]"
                aria-hidden="true"
              />
              <h2 className="m-0 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#d4d0ca]">
                Project archive
              </h2>
            </div>

            <p className="m-0 font-mono text-[9px] uppercase tracking-[0.08em] text-[#85837f]">
              {projectCount} {projects.length === 1 ? 'project' : 'projects'}
            </p>
          </div>

          {/* Project collection */}
          {projects.length === 0 ? (
            <div className="flex min-h-[340px] flex-col items-start justify-center border-b border-[rgba(244,242,238,0.16)] py-16">
              <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.13em] text-[#f06445]">
                Nothing published yet
              </p>

              <h2 className="mb-3 max-w-[600px] text-[clamp(34px,5vw,58px)] font-bold leading-[0.98] tracking-[-0.065em]">
                The next project is on its way.
              </h2>

              <p className="mb-0 max-w-[420px] text-[13px] leading-[1.8] text-[#99958f]">
                This collection will grow as new projects are completed and
                published.
              </p>

              <Link
                className="group mt-8 inline-flex items-center gap-2 border-b border-white/20 pb-2 text-[10px] font-bold uppercase tracking-[0.08em] transition-colors hover:border-[#f06445] hover:text-[#f06445]"
                href="/"
              >
                Back to home
                <ArrowUpRight
                  size={13}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-12 pt-8 max-[760px]:grid-cols-1 max-[760px]:gap-y-9">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          )}
        </section>
      </article>
    </main>
  );
}
