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
      <main className="mx-auto w-[min(1440px,calc(100%-112px))] max-[1020px]:w-[min(1440px,calc(100%-72px))] max-[760px]:w-[calc(100%-36px)] max-[420px]:w-[calc(100%-28px)]">
        <SiteNav />
        <section className="flex min-h-[260px] flex-col items-start justify-center border-b border-[rgba(244,242,238,0.16)]" aria-live="polite">
          <p className="mb-[22px] flex items-center gap-[9px] font-mono text-[10px] font-semibold uppercase tracking-[0.11em] text-[#9c9b98]">Portfolio API</p>
          <h1 className="mb-3 text-[clamp(30px,5vw,52px)] font-extrabold tracking-[-0.07em]">Projects are temporarily unavailable.</h1>
          <p className="text-[14px] leading-[1.7] text-[#9c9b98]">The database-backed API could not be reached.</p>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto w-[min(1440px,calc(100%-112px))] max-[1020px]:w-[min(1440px,calc(100%-72px))] max-[760px]:w-[calc(100%-36px)] max-[420px]:w-[calc(100%-28px)]">
      <SiteNav />

      <section className="relative grid min-h-[min(770px,calc(100svh-79px))] grid-cols-[minmax(0,1.06fr)_minmax(360px,0.94fr)] items-center gap-0 py-11 pb-[54px] max-[1020px]:grid-cols-[minmax(0,1.08fr)_minmax(300px,0.92fr)] max-[760px]:min-h-0 max-[760px]:grid-cols-1 max-[760px]:py-[70px] max-[760px]:pb-5" id="top" aria-labelledby="home-title">
        <div className="relative z-[2] py-[18px] pb-[42px] max-[760px]:p-0">
          <p className="mb-[22px] flex items-center gap-[9px] font-mono text-[10px] font-semibold uppercase tracking-[0.11em] leading-[1.5] text-[#9c9b98]" data-motion="eyebrow">
            <span className="h-[7px] w-[7px] shrink-0 bg-[#f06445]" aria-hidden="true" />
            Full-stack AI engineer
          </p>
          <h1 className="m-0 text-[clamp(68px,9.1vw,132px)] font-black uppercase leading-[0.83] tracking-[-0.09em] max-[1020px]:text-[clamp(62px,9.6vw,100px)] max-[760px]:text-[clamp(62px,15vw,112px)] max-[420px]:text-[clamp(55px,14.5vw,72px)]" id="home-title" data-motion="title">
            <span className="block whitespace-nowrap">MUHAMMAD</span>
            <span className="block whitespace-nowrap">BILAL<span className="text-[#f06445]">.</span></span>
          </h1>
          <p className="my-[30px] mb-[26px] max-w-[470px] text-[15px] leading-[1.8] text-[#9c9b98] max-[760px]:mt-6 max-[760px]:text-[14px]" data-motion="copy">
            I&apos;m Bilal, a Software Engineering graduate creating modern
            websites, full-stack products, and thoughtful AI-powered solutions.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-[18px]" data-motion="cta">
            <Link className="inline-flex min-h-[46px] items-center justify-center gap-[22px] bg-[#f06445] px-[17px] text-[10px] font-extrabold uppercase tracking-[0.06em] transition duration-200 hover:-translate-y-0.5 hover:bg-[#ff7654] [&>span]:text-[15px] [&>span]:transition-transform [&>span]:duration-200 hover:[&>span]:translate-x-0.5 hover:[&>span]:-translate-y-0.5" href="/projects">
              Explore my work <span aria-hidden="true">↗</span>
            </Link>
            <span className="font-mono text-[9px] tracking-[0.015em] text-[#696967] max-[420px]:text-[8px]">Full stack · Available for opportunities</span>
          </div>
        </div>

        <div className="relative isolate grid min-h-[545px] items-end justify-items-center max-[1020px]:min-h-[480px] max-[760px]:mt-6 max-[760px]:h-[min(110vw,540px)] max-[760px]:min-h-0 max-[760px]:w-full max-[760px]:max-w-[560px]" data-motion="portrait" data-float>
          <div className="absolute left-1/2 top-1/2 z-[-1] aspect-square w-[min(98%,545px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(240,100,69,0.28)] bg-[radial-gradient(circle_at_32%_28%,rgba(255,121,80,0.96),rgba(195,66,45,0.93)_46%,rgba(73,40,35,0.55)_78%,transparent_79%)] shadow-[0_0_100px_rgba(240,100,69,0.08),inset_-24px_-24px_70px_rgba(20,20,20,0.35)] max-[760px]:w-[88%]" data-spin aria-hidden="true" />
          <div className="relative z-[1] self-center aspect-square w-[min(88%,500px)] overflow-hidden rounded-full border border-[rgba(244,242,238,0.18)] bg-[radial-gradient(circle_at_34%_28%,#fa7957_0%,#d95439_48%,#70382f_100%)] shadow-[0_24px_70px_rgba(0,0,0,0.28),0_0_90px_rgba(240,100,69,0.12)] max-[760px]:w-[88%]">
            <Image
              src="/images/profile.png"
              alt="Portrait of Bilal inside an orange circular frame"
              fill
              priority
              sizes="(max-width: 760px) 85vw, 48vw"
              className="object-cover object-center"
            />
          </div>
          
        </div>
      </section>

      

      <section className="border-t border-[rgba(244,242,238,0.16)] py-[104px] pb-[114px] max-[760px]:py-[72px] max-[760px]:pb-20" id="work" aria-labelledby="work-title">
        <div className="mb-8 flex items-end justify-between gap-6 max-[760px]:items-start">
          <div>
            <p className="mb-[14px] flex items-center gap-[9px] font-mono text-[10px] font-semibold uppercase tracking-[0.11em] text-[#9c9b98]" data-reveal>Selected work</p>
            <h2 className="m-0 max-w-[730px] text-[clamp(36px,5.6vw,72px)] font-extrabold leading-[0.98] tracking-[-0.075em] max-[760px]:text-[clamp(36px,9vw,60px)]" id="work-title" data-reveal>
              Projects with a purpose<span className="text-[#f06445]">.</span>
            </h2>
          </div>
          <div className="flex items-center gap-[22px] pb-[5px] max-[760px]:flex-col max-[760px]:items-end max-[760px]:gap-2">
            <p className="whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.08em] text-[#9c9b98]">{projects.length.toString().padStart(2, '0')} projects</p>
            <Link className="inline-flex w-fit items-center gap-[9px] border-b border-transparent text-[11px] font-bold transition-colors hover:border-[#f06445] hover:text-[#f4f2ee] [&>span]:text-[15px] [&>span]:text-[#f06445]" href="/projects">View all <span aria-hidden="true">↗</span></Link>
          </div>
        </div>

        {projects.length === 0 ? (
          <div className="flex min-h-[260px] flex-col items-start justify-center border-b border-[rgba(244,242,238,0.16)]">
            <h2 className="mb-3 text-[clamp(30px,5vw,52px)] font-extrabold tracking-[-0.07em]">No projects published yet.</h2>
            <p className="text-[14px] leading-[1.7] text-[#9c9b98]">New work will appear here when it is added to the database.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 max-[760px]:grid-cols-1">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}
        <Link className="mt-[26px] inline-flex w-fit items-center gap-[9px] border-b border-transparent text-[11px] font-bold text-[#9c9b98] transition-colors hover:border-[#f06445] hover:text-[#f4f2ee] [&>span]:text-[15px] [&>span]:text-[#f06445]" href="/projects">
          Explore the complete project archive <span aria-hidden="true">↗</span>
        </Link>
      </section>

    </main>
  );
}
