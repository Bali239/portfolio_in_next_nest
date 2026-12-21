import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SiteNav } from '@/components/layout/SiteNav';
import { ProjectCard } from '@/features/projects/components/ProjectCard';
import { HomeProfilePreviews, ProfileHero } from '@/features/profile/components/ProfileSections';
import { getPortfolioContent } from '@/lib/api/portfolio-content';
import { getProjects } from '@/lib/api/projects';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Muhammad Bilal | Full-stack AI Engineer',
  description: 'Explore Muhammad Bilal’s profile, engineering experience, services, and selected projects.',
};

const containerWidth = 'mx-auto w-[min(1440px,calc(100%-112px))] max-[1020px]:w-[min(1440px,calc(100%-72px))] max-[760px]:w-[calc(100%-36px)] max-[420px]:w-[calc(100%-28px)]';

export default async function Home() {
  const [content, projectResult] = await Promise.all([
    getPortfolioContent(),
    getProjects().then((projects) => ({ projects, failed: false })).catch(() => ({ projects: [], failed: true })),
  ]);
  const { projects, failed } = projectResult;

  return (
    <main>
      <div className={containerWidth}><SiteNav /></div>
      <ProfileHero profile={content.profile} />
      <HomeProfilePreviews content={content} />

      <section className={`${containerWidth} py-19 max-[760px]:py-14`} id="work" aria-labelledby="work-title">
        <div className="mb-8 flex items-end justify-between gap-6 max-[760px]:items-start" data-reveal>
          <div>
            <p className="mb-3 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#f06445]">Selected work</p>
            <h2 className="m-0 max-w-180 text-[clamp(34px,5.4vw,68px)] font-extrabold leading-[0.98] tracking-[-0.065em]" id="work-title">Projects with a purpose<span className="text-[#f06445]">.</span></h2>
          </div>
          <div className="flex items-center gap-5 pb-1 max-[600px]:flex-col max-[600px]:items-end max-[600px]:gap-2">
            <p className="m-0 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.08em] text-[#9c9b98]">{projects.length.toString().padStart(2, '0')} projects</p>
            <Link className="group inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#d3d0ca] transition-colors hover:text-[#f06445]" href="/projects">View all <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={14} aria-hidden="true" /></Link>
          </div>
        </div>

        {failed ? (
          <div className="border-y border-[rgba(244,242,238,0.12)] py-8" role="status">
            <p className="m-0 text-[14px] font-semibold">Projects are temporarily unavailable.</p>
            <p className="mb-0 mt-2 text-[12px] text-[#9c9b98]">The rest of the profile is still available.</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="border-y border-[rgba(244,242,238,0.12)] py-8">
            <p className="m-0 text-[14px] font-semibold">No projects yet.</p>
            <p className="mb-0 mt-2 text-[12px] text-[#9c9b98]">New work will appear here when it is published.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 max-[760px]:grid-cols-1">
            {projects.slice(0, 4).map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
          </div>
        )}
        {!failed && projects.length > 0 && <Link className="group mt-6 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.07em] text-[#9c9b98] transition-colors hover:text-[#f4f2ee]" href="/projects">Explore the complete project archive <ArrowUpRight className="text-[#f06445] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={14} aria-hidden="true" /></Link>}
      </section>

      <section className={`${containerWidth} flex flex-wrap items-center justify-between gap-5 border-t border-[rgba(244,242,238,0.16)] py-12`} id="contact" aria-label="Get in touch" data-reveal>
        <div>
          <p className="mb-2 font-mono text-[9px] uppercase tracking-widest text-[#f06445]">Have a good problem to solve?</p>
          <p className="m-0 text-[clamp(22px,3vw,34px)] font-bold tracking-[-0.045em]">{content.contact?.headline || 'Let’s make something useful.'}</p>
          {content.contact?.availabilityMessage && <p className="mb-0 mt-2 text-[12px] text-[#9c9b98]">{content.contact.availabilityMessage}</p>}
        </div>
        <Link className="group inline-flex min-h-11 items-center gap-2 border border-[rgba(244,242,238,0.18)] px-4 text-[10px] font-bold uppercase tracking-[0.06em] transition-colors hover:border-[#f06445]" href="/contact">Get in touch <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={14} aria-hidden="true" /></Link>
      </section>
    </main>
  );
}