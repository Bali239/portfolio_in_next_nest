import Link from 'next/link';
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  MapPin,
} from 'lucide-react';

import type {
  PortfolioContent,
  ProfileContent,
} from '@/lib/api/portfolio-content';
import { AboutPortrait } from './AboutPortrait';
import {
  hasText,
  imageSource,
  isSafeHref,
  sortExperience,
} from './about-utils';

export function AboutHero({
  profile,
  content,
}: {
  profile?: ProfileContent;
  content?: PortfolioContent;
}) {
  const name = profile?.fullName?.trim() || 'Muhammad Bilal';
  const title =
    profile?.professionalTitle?.trim() ||
    'Software Developer & AI Enthusiast';
  const introduction =
    profile?.shortIntroduction?.trim() || profile?.heroContent?.trim();
  const location = profile?.location?.trim();
  const availability = profile?.availabilityStatus?.trim();
  const portrait = imageSource(profile?.profileImage?.trim());
  const resume = isSafeHref(profile?.resumeUrl)
    ? profile?.resumeUrl?.trim()
    : undefined;

  const sortedExp = content ? sortExperience(content.experience) : [];
  const latestRole = sortedExp[0];

  const publishedSkills = (content?.skills ?? []).filter(
    (s) => hasText(s.name) && s.isPublished !== false,
  );
  const topSkills = [...publishedSkills]
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
    .slice(0, 3);

  const hasSnapshot = Boolean(
    latestRole || publishedSkills.length > 0 || location || availability,
  );

  return (
    <header className="about-container pb-10 pt-8 sm:pt-12">
      {/* Primary Bento Grid: Identity Card + Portrait Card */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        {/* Left: Editorial Studio Identity Card */}
        <div
          className={`relative flex flex-col justify-between overflow-hidden border border-white/10 bg-[radial-gradient(ellipse_at_100%_0%,rgba(240,100,69,0.09),transparent_52%),#222221] p-7 sm:p-10 lg:p-12 ${
            portrait ? 'lg:col-span-8' : 'lg:col-span-12'
          }`}
        >
          {/* Top bar: Eyebrow + Live Status */}
          <div
            className="flex flex-wrap items-center justify-between gap-4"
            data-motion="eyebrow"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#f06445]" aria-hidden="true" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f06445]">
                Studio Profile / About
              </span>
            </div>

            {availability && (
              <span className="inline-flex items-center gap-2 border border-white/10 bg-[#1a1a19] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-[#d3d0ca]">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-[pulse_2.8s_ease-in-out_infinite] rounded-full bg-[#f06445]" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#f06445]" />
                </span>
                {availability}
              </span>
            )}
          </div>

          {/* Core Headline & Pitch */}
          <div className="my-10 sm:my-12">
            <h1
              className="m-0 max-w-[780px] wrap-break-word text-[clamp(40px,5.6vw,78px)] font-black leading-[0.94] tracking-[-0.065em] text-[#f4f2ee]"
              data-motion="title"
            >
              {name}
              <span className="text-[#f06445]">.</span>
            </h1>

            <p
              className="mb-0 mt-4 max-w-[640px] text-[clamp(18px,2.2vw,26px)] font-medium leading-[1.3] tracking-[-0.03em] text-[#f06445]"
              data-motion="copy"
            >
              {title}
            </p>

            {introduction && (
              <p
                className="mb-0 mt-6 max-w-[600px] whitespace-pre-line text-[14px] leading-[1.9] text-[#aaa7a1] sm:text-[15px]"
                data-motion="meta"
              >
                {introduction}
              </p>
            )}
          </div>

          {/* Bottom Action Bar */}
          <div
            className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6"
            data-motion="cta"
          >
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="group inline-flex min-h-12 items-center gap-6 bg-[#f06445] px-5 text-[10px] font-extrabold uppercase tracking-[0.09em] text-[#191817] transition-all duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#ff795a] hover:shadow-[0_8px_30px_rgba(240,100,69,0.2)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f06445]"
              >
                Let&apos;s connect
                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              {resume && (
                <a
                  href={resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-12 items-center gap-3 border border-white/15 bg-[#1b1b1a] px-5 text-[10px] font-bold uppercase tracking-[0.09em] text-[#dedad3] transition-all duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#f06445] hover:text-[#f06445] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f06445]"
                >
                  Download CV
                  <ArrowDownToLine
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-[260ms] group-hover:translate-y-0.5"
                  />
                </a>
              )}
            </div>

            {location && (
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.09em] text-[#99958f]">
                <MapPin
                  size={14}
                  className="text-[#f06445]"
                  aria-hidden="true"
                />
                {location}
              </span>
            )}
          </div>
        </div>

        {/* Right: Portrait Bento Card */}
        {portrait && (
          <div
            className="flex flex-col justify-between border border-white/10 bg-[#1a1a19] p-3 lg:col-span-4"
            data-motion="portrait"
          >
            <div className="h-full" data-float>
              <AboutPortrait src={portrait} name={name} />
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-white/[0.08] px-2 pb-1 pt-3">
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#85817b]">
                {name}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#f06445]">
                Software / AI
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Row 2: 3-Card Bento Quick Snapshot Strip */}
      {hasSnapshot && (
        <div
          className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3"
          data-motion="cta"
        >
          {/* Snapshot 1: Current / Latest Role */}
          {latestRole && (
            <a
              href="#journey"
              className="group flex flex-col justify-between border border-white/10 bg-[#1c1c1b] p-5 transition-all duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#f06445]/50 hover:bg-[#222221]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[#f06445]">
                  <BriefcaseBusiness size={13} aria-hidden="true" />
                  {latestRole.currentlyWorking ? 'Current role' : 'Latest role'}
                </span>
                <ArrowDown
                  size={13}
                  aria-hidden="true"
                  className="text-[#625e58] transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-[#f06445]"
                />
              </div>
              <div className="mt-4">
                <p className="m-0 truncate text-sm font-bold text-[#f4f2ee]">
                  {latestRole.position || latestRole.company}
                </p>
                {latestRole.company && latestRole.position && (
                  <p className="mb-0 mt-1 truncate text-xs text-[#9c9b98]">
                    {latestRole.company}
                  </p>
                )}
              </div>
            </a>
          )}

          {/* Snapshot 2: Core Capabilities */}
          {publishedSkills.length > 0 && (
            <a
              href="#expertise"
              className="group flex flex-col justify-between border border-white/10 bg-[#1c1c1b] p-5 transition-all duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#f06445]/50 hover:bg-[#222221]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[#f06445]">
                  <Code2 size={13} aria-hidden="true" />
                  {String(publishedSkills.length).padStart(2, '0')} Capabilities
                </span>
                <ArrowDown
                  size={13}
                  aria-hidden="true"
                  className="text-[#625e58] transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-[#f06445]"
                />
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {topSkills.map((skill) => (
                  <span
                    key={skill.id}
                    className="border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-[#d3d0ca]"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </a>
          )}

          {/* Snapshot 3: Projects / Contact */}
          <Link
            href="/projects"
            className="group flex flex-col justify-between border border-white/10 bg-[#1c1c1b] p-5 transition-all duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#f06445]/50 hover:bg-[#222221]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#f06445]">
                Selected Work
              </span>
              <ArrowUpRight
                size={13}
                aria-hidden="true"
                className="text-[#625e58] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#f06445]"
              />
            </div>
            <div className="mt-4">
              <p className="m-0 text-sm font-bold text-[#f4f2ee]">
                Explore case studies
              </p>
              <p className="mb-0 mt-1 text-xs text-[#9c9b98]">
                Products, architecture & engineering
              </p>
            </div>
          </Link>
        </div>
      )}
    </header>
  );
}
