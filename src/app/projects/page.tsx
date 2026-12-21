import type { Metadata } from 'next';
import Link from 'next/link';
import { ProjectCard } from '@/features/projects/components/ProjectCard';
import { SiteNav } from '@/components/layout/SiteNav';
import { getProjects } from '@/lib/api/projects';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Selected work',
  description: 'Selected product and engineering projects by Muhammad Bilal.',
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <main className="mx-auto w-[min(1440px,calc(100%-112px))] max-[1020px]:w-[min(1440px,calc(100%-72px))] max-[760px]:w-[calc(100%-36px)] max-[420px]:w-[calc(100%-28px)]">
      <SiteNav />

      <section className="min-h-[calc(100vh-79px)] py-[84px] pb-[110px] max-[760px]:min-h-[calc(100vh-68px)] max-[760px]:py-16 max-[760px]:pb-20" aria-labelledby="projects-title">
        <div className="max-w-[900px] pb-16 max-[760px]:pb-12">
          <p className="mb-[22px] flex items-center gap-[9px] font-mono text-[10px] font-semibold uppercase tracking-[0.11em] text-[#9c9b98]" data-motion="eyebrow">Project archive</p>
          <h1 className="m-0 text-[clamp(50px,8.5vw,112px)] font-extrabold leading-[0.9] tracking-[-0.09em] max-[760px]:text-[clamp(50px,13vw,84px)]" id="projects-title" data-motion="title">Selected projects</h1>
          <p className="mt-6 max-w-[580px] text-[15px] leading-[1.8] text-[#9c9b98]" data-motion="copy">
            A collection of products and experiments I&apos;ve designed and built.
          </p>
        </div>

        <div className="flex min-h-[45px] items-center justify-between border-y border-[rgba(244,242,238,0.16)]">
          <p className="my-0 flex items-center gap-[9px] font-mono text-[10px] font-semibold uppercase tracking-[0.11em] text-[#9c9b98]" data-reveal>All work</p>
          <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#9c9b98]">
            {projects.length.toString().padStart(2, '0')} projects
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="flex min-h-[260px] flex-col items-start justify-center border-b border-[rgba(244,242,238,0.16)]">
            <h2 className="mb-3 text-[clamp(30px,5vw,52px)] font-extrabold tracking-[-0.07em]">No projects yet.</h2>
            <p className="text-[14px] leading-[1.7] text-[#9c9b98]">New work will appear here when it is added to the database.</p>
            <Link className="mt-[14px] inline-flex items-center gap-[9px] border-b border-transparent text-[11px] font-bold transition-colors hover:border-[#f06445]" href="/">
              Back to home <span aria-hidden="true">→</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 max-[760px]:grid-cols-1">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
