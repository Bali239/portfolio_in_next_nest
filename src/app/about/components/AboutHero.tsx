import Link from 'next/link';
import { ArrowDownToLine, ArrowUpRight, MapPin } from 'lucide-react';
import type { ProfileContent } from '@/lib/api/portfolio-content';
import { AboutPortrait } from './AboutPortrait';
import { imageSource, isSafeHref } from './about-utils';

export function AboutHero({ profile }: { profile?: ProfileContent }) {
  const name = profile?.fullName?.trim();
  const title = profile?.professionalTitle?.trim() || 'Software developer with an interest in AI engineering';
  const introduction = profile?.shortIntroduction?.trim() || profile?.heroContent?.trim();
  const portrait = imageSource(profile?.profileImage?.trim());
  const resume = isSafeHref(profile?.resumeUrl) ? profile?.resumeUrl?.trim() : undefined;

  return (
    <header className={`about-container grid min-h-[min(700px,calc(100svh-78px))] ${portrait ? 'grid-cols-[minmax(0,1.08fr)_minmax(280px,.72fr)]' : 'grid-cols-1'} items-center gap-[clamp(32px,7vw,112px)] py-[clamp(56px,8vw,112px)] max-[760px]:min-h-0 max-[760px]:grid-cols-1 max-[760px]:gap-9 max-[760px]:py-16`}>
      <div className="min-w-0">
        <p className="mb-7 flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[.15em] text-[#f06445]" data-motion="eyebrow"><span className="h-px w-8 bg-[#f06445]" aria-hidden="true" />About me</p>
        <h1 className="m-0 max-w-[820px] wrap-break-word text-[clamp(48px,7.2vw,102px)] font-black leading-[.88] tracking-[-.075em]" data-motion="title">
          {name || title}<span className="text-[#f06445]">.</span>
        </h1>
        {name && <p className="mb-0 mt-7 max-w-[620px] text-[clamp(20px,2.7vw,34px)] font-medium leading-[1.25] tracking-[-.04em] text-[#d9d5cf]" data-motion="copy">{title}</p>}
        {introduction && <p className="mb-0 mt-5 max-w-[560px] whitespace-pre-line text-[15px] leading-[1.85] text-[#aaa7a1]" data-reveal>{introduction}</p>}
        {(profile?.location?.trim() || profile?.availabilityStatus?.trim()) && <p className="mb-0 mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[10px] uppercase tracking-[.08em] text-[#97938d]" data-reveal>
          {profile.location?.trim() && <span className="inline-flex items-center gap-2"><MapPin size={14} aria-hidden="true" />{profile.location.trim()}</span>}
          {profile.availabilityStatus?.trim() && <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#f06445]" aria-hidden="true" />{profile.availabilityStatus.trim()}</span>}
        </p>}
        <div className="mt-8 flex flex-wrap items-center gap-3" data-motion="cta">
          <Link className="group inline-flex min-h-12 items-center gap-3 bg-[#f06445] px-5 text-[10px] font-extrabold uppercase tracking-[.08em] text-[#191817] transition-colors hover:bg-[#ff795a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f06445]" href="/contact">Start a conversation <ArrowUpRight size={15} aria-hidden="true" /></Link>
          {resume && <a className="inline-flex min-h-12 items-center gap-2 border border-white/15 px-4 text-[10px] font-bold uppercase tracking-[.08em] text-[#e2ded7] transition-colors hover:border-[#f06445] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f06445]" href={resume} target="_blank" rel="noreferrer">Download CV <ArrowDownToLine size={14} aria-hidden="true" /></a>}
        </div>
      </div>
      {portrait && name && <div className="relative mx-auto w-full max-w-[420px] max-[760px]:max-w-[360px]" data-motion="portrait">
        <span className="absolute -bottom-4 -left-4 h-[72%] w-[72%] border border-[#f06445]/50" aria-hidden="true" />
        <AboutPortrait src={portrait} name={name} />
      </div>}
    </header>
  );
}