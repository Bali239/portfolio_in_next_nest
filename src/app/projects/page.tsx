import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { ArrowUpRight } from 'lucide-react';

import { SiteNav } from '@/components/layout/SiteNav';
import { ProjectsExplorer } from '@/features/projects/components/ProjectsExplorer';
import { getProjects } from '@/lib/api/projects';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Selected Work | Muhammad Bilal',
  description:
    'Explore selected software development projects, products, and experiments by Muhammad Bilal.',
};

export default async function ProjectsPage() {
  const { projects, failed } = await getProjects()
    .then((items) => ({ projects: items, failed: false }))
    .catch(() => ({ projects: [], failed: true }));

  return (
    <main id="main-content" className="min-h-screen">
      <div className="about-container">
        <SiteNav />
      </div>

      <article className="about-container">
        <section
          className="pb-24 pt-8 max-[760px]:pb-16 max-[760px]:pt-6"
          aria-labelledby="projects-title"
        >
          <h1
            id="projects-title"
            className="mb-6 text-[clamp(34px,4.5vw,54px)] font-extrabold leading-none tracking-[-0.065em]"
            data-motion="title"
          >
            Projects<span className="text-[#f06445]">.</span>
          </h1>

          {/* Project collection */}
          {failed ? (
            <div className="border-y border-[rgba(244,242,238,0.16)] py-12" role="status">
              <p className="m-0 text-[15px] font-semibold">Projects are temporarily unavailable.</p>
              <p className="mb-0 mt-2 text-[13px] text-[#99958f]">
                Unable to reach the portfolio API right now. Please try again shortly.
              </p>
            </div>
          ) : projects.length === 0 ? (
            <>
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
                  00 projects
                </p>
              </div>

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
            </>
          ) : (
            <Suspense fallback={<div className="h-96 animate-pulse bg-white/[0.03]" />}>
              <ProjectsExplorer projects={projects} />
            </Suspense>
          )}
        </section>
      </article>
    </main>
  );
}
