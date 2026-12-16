import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteNav } from '@/components/layout/SiteNav';
import { getPublicContent } from '@/lib/api/content';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'About | Developer Portfolio',
  description:
    'Learn about Bilal, a Software Engineering graduate and Full Stack AI Engineer.',
};

export default async function AboutPage() {
  const [profiles, skills] = await Promise.all([getPublicContent<{ fullName?: string; professionalTitle?: string; shortIntroduction?: string; biography?: string }>('profile'), getPublicContent<{ name?: string; category?: string; description?: string }>('skills')]);
  const profile = profiles[0];
  const focusAreas = skills.slice(0, 3).map((skill, index) => ({ number: String(index + 1).padStart(2, '0'), title: skill.category ?? skill.name ?? 'Skill', description: skill.description ?? skill.name ?? '' }));
  return (
    <main className="mx-auto w-[min(1440px,calc(100%-112px))] max-[1020px]:w-[min(1440px,calc(100%-72px))] max-[760px]:w-[calc(100%-36px)] max-[420px]:w-[calc(100%-28px)]">
      <SiteNav />

      <article className="py-[82px] pb-24 max-[760px]:py-[62px] max-[760px]:pb-[76px]">
        <header className="max-w-[960px] pb-[72px] max-[760px]:pb-[50px]">
          <p className="mb-[22px] flex items-center gap-[9px] font-mono text-[10px] font-semibold uppercase tracking-[0.11em] text-[#9c9b98]" data-motion="eyebrow">A little about me</p>
          <h1 className="m-0 max-w-[920px] text-[clamp(50px,8.5vw,112px)] font-extrabold leading-[0.9] tracking-[-0.09em] max-[760px]:text-[clamp(50px,13vw,84px)]" data-motion="title">
            {profile?.shortIntroduction ?? 'Engineering useful things, from the interface to the API.'}
          </h1>
          <p className="mt-[30px] max-w-[680px] text-[18px] leading-[1.75] text-[#9c9b98] max-[760px]:text-base" data-motion="copy">
            {profile?.biography ?? 'I&apos;m Bilal, a Software Engineering graduate and Full Stack AI Engineer. I enjoy turning ideas into modern websites, web applications, and AI-powered solutions.'}
          </p>
        </header>

        <section className="grid grid-cols-[minmax(180px,0.6fr)_minmax(0,1.4fr)] gap-12 border-t border-[rgba(244,242,238,0.16)] py-9 pb-[54px] max-[760px]:grid-cols-1 max-[760px]:gap-1 max-[760px]:py-[30px] max-[760px]:pb-10" aria-labelledby="about-story-title" data-reveal>
          <h2 id="about-story-title" className="flex items-center gap-[9px] font-mono text-[10px] font-semibold uppercase tracking-[0.11em] text-[#9c9b98]">
            How I work
          </h2>
          <div className="max-w-[720px] text-[15px] leading-[1.85] text-[#c6c4c0] [&>p]:m-0 [&>p+p]:mt-[18px]">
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

        <section className="pt-4" aria-labelledby="about-focus-title">
          <div className="flex min-h-11 items-center justify-between border-y border-[rgba(244,242,238,0.16)]">
            <h2 id="about-focus-title" className="flex items-center gap-[9px] font-mono text-[10px] font-semibold uppercase tracking-[0.11em] text-[#9c9b98]">
              Areas of focus
            </h2>
            <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#9c9b98]">Full stack</p>
          </div>
          <div className="grid grid-cols-3 border-b border-[rgba(244,242,238,0.16)] max-[760px]:grid-cols-1">
            {(focusAreas.length ? focusAreas : [{ number: '01', title: 'Full stack', description: 'Modern interfaces, APIs, and database-backed products.' }]).map((area) => (
              <article className="min-h-[240px] border-r border-[rgba(244,242,238,0.16)] p-6 first:pl-0 last:border-r-0 max-[760px]:min-h-0 max-[760px]:border-b max-[760px]:border-r-0 max-[760px]:py-5 max-[760px]:first:pl-0" key={area.number} data-reveal>
                <span className="font-mono text-[10px] text-[#f06445]">{area.number}</span>
                <h3 className="mb-3 mt-12 text-[26px] font-bold tracking-[-0.055em] max-[760px]:mt-6">{area.title}</h3>
                <p className="m-0 max-w-[300px] text-[13px] leading-[1.7] text-[#9c9b98]">{area.description}</p>
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-[58px] flex min-h-[190px] items-center justify-between gap-6 border-t border-[rgba(244,242,238,0.16)] py-[30px] max-[760px]:mt-9 max-[760px]:min-h-0 max-[760px]:items-start max-[760px]:flex-col" data-reveal>
          <div>
            <p className="mb-3 flex items-center gap-[9px] font-mono text-[10px] font-semibold uppercase tracking-[0.11em] text-[#9c9b98]">Want to see what I build?</p>
            <p className="m-0 text-[clamp(24px,4vw,40px)] font-bold tracking-[-0.06em]">Explore the projects I&apos;ve worked on.</p>
          </div>
          <Link className="inline-flex items-center gap-[9px] border-b border-transparent text-[11px] font-bold transition-colors hover:border-[#f06445] [&>span]:text-[15px] [&>span]:text-[#f06445]" href="/projects">
            Browse projects <span aria-hidden="true">→</span>
          </Link>
        </footer>
      </article>
    </main>
  );
}
