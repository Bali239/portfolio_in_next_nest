
import Link from 'next/link';
import {
  ArrowDownToLine,
  ArrowUpRight,
  MapPin,
} from 'lucide-react';

import type { ProfileContent } from '@/lib/api/portfolio-content';
import { AboutPortrait } from './AboutPortrait';
import { imageSource, isSafeHref } from './about-utils';

export function AboutHero({
  profile,
}: {
  profile?: ProfileContent;
}) {
  const name = profile?.fullName?.trim();

  const title =
    profile?.professionalTitle?.trim() ||
    'Software Developer & AI Enthusiast';

  const introduction =
    profile?.shortIntroduction?.trim() ||
    profile?.heroContent?.trim();

  const location = profile?.location?.trim();
  const availability = profile?.availabilityStatus?.trim();

  const portrait = imageSource(profile?.profileImage?.trim());

  const resume = isSafeHref(profile?.resumeUrl)
    ? profile?.resumeUrl?.trim()
    : undefined;

  return (
    <header
      className="about-container relative grid min-h-[min(760px,calc(100svh-78px))] grid-cols-[minmax(0,1.1fr)_minmax(260px,.75fr)] items-center gap-[clamp(40px,7vw,110px)] py-[clamp(64px,9vw,120px)] max-[760px]:min-h-0 max-[760px]:grid-cols-1 max-[760px]:gap-12 max-[760px]:py-16"
    >
      {/* Introduction */}
      <div className="relative z-10 min-w-0">

        {/* Eyebrow */}
        <div
          className="mb-9 flex items-center gap-3"
          data-motion="eyebrow"
        >
          <span className="h-px w-9 bg-[#f06445]" aria-hidden="true" />

          <span className="font-mono text-[10px] font-semibold uppercase tracking-[.19em] text-[#f06445]">
            Get to know me
          </span>

          <span className="font-mono text-[9px] text-[#77736d]">
            / ABOUT
          </span>
        </div>

        {/* Name */}
        <h1
          className="m-0 max-w-[850px] break-words text-[clamp(54px,8.2vw,112px)] font-black leading-[.86] tracking-[-.085em] text-[#f2f0ea]"
          data-motion="title"
        >
          {name || title}
          <span className="text-[#f06445]">.</span>
        </h1>

        {/* Professional identity */}
        {name && (
          <div
            className="mt-8 max-w-[620px]"
            data-motion="copy"
          >
            <p className="mb-0 text-[clamp(21px,2.8vw,36px)] font-medium leading-[1.2] tracking-[-.045em] text-[#d9d5cf]">
              {title}
            </p>
          </div>
        )}

        {/* Introduction */}
        {introduction && (
          <p
            className="mb-0 mt-6 max-w-[570px] whitespace-pre-line text-[14px] leading-[2] text-[#a6a29b] sm:text-[15px]"
            data-motion="copy"
          >
            {introduction}
          </p>
        )}

        {/* Location and availability */}
        {(location || availability) && (
          <div
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4"
            data-motion="meta"
          >
            {location && (
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.09em] text-[#99958f]">
                <MapPin
                  size={14}
                  className="text-[#f06445]"
                  aria-hidden="true"
                />
                {location}
              </span>
            )}

            {availability && (
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.08em] text-[#c4c0b9]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#f06445]"
                  aria-hidden="true"
                />
                {availability}
              </span>
            )}
          </div>
        )}

        {/* Actions */}
        <div
          className="mt-10 flex flex-wrap items-center gap-3"
          data-motion="cta"
        >
          <Link
            href="/contact"
            className="group inline-flex min-h-[50px] items-center gap-8 bg-[#f06445] px-5 text-[10px] font-extrabold uppercase tracking-[.09em] text-[#191817] transition-all duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#ff795a] hover:shadow-[0_8px_30px_rgba(240,100,69,.18)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f06445]"
          >
            Let&apos;s connect

            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

          {resume && (
            <a
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[50px] items-center gap-3 border border-white/15 px-5 text-[10px] font-bold uppercase tracking-[.09em] text-[#dedad3] transition-all duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#f06445] hover:text-[#f06445] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f06445]"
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
      </div>

      {/* Portrait */}
      {portrait && name && (
        <div
          className="relative mx-auto w-full max-w-[430px] max-[760px]:max-w-[350px]"
          data-motion="portrait"
        >
          <div data-float>
          {/* Decorative backdrop */}
          <div
            aria-hidden="true"
            className="absolute -right-5 -top-5 h-32 w-32 border-r border-t border-[#f06445]/40"
          />

          <div
            aria-hidden="true"
            className="absolute -bottom-5 -left-5 h-32 w-32 border-b border-l border-[#f06445]/40"
          />

          {/* Image container */}
          <div className="relative overflow-hidden border border-white/10 bg-[#191919]">
            <AboutPortrait src={portrait} name={name} />

            {/* Subtle image overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"
            />
          </div>

          {/* Portrait caption */}
          <div className="mt-5 flex items-center justify-between gap-3">
            <span className="font-mono text-[9px] uppercase tracking-[.13em] text-[#85817b]">
              {name}
            </span>

            <span className="font-mono text-[9px] uppercase tracking-[.13em] text-[#f06445]">
              Software / AI
            </span>
          </div>
          </div>
        </div>
      )}
    </header>
  );
}
