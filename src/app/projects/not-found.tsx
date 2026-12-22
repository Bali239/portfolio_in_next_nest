
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

import { SiteNav } from '@/components/layout/SiteNav';

export default function ProjectNotFound() {
  return (
    <main className="min-h-screen">
      <div className="about-container">
        <SiteNav />
      </div>

      <section
        className="about-container flex min-h-[calc(100svh-90px)] flex-col justify-center pb-24 pt-12"
        aria-labelledby="not-found-title"
      >
        <div className="max-w-[850px]">
          <p
            className="mb-7 flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f06445]"
            data-motion="eyebrow"
          >
            <span className="h-px w-7 bg-[#f06445]" aria-hidden="true" />
            404 / Project not found
          </p>

          <h1
            id="not-found-title"
            className="m-0 text-[clamp(48px,9vw,108px)] font-extrabold leading-[0.88] tracking-[-0.085em]"
            data-motion="title"
          >
            Lost in
            <br />
            <span className="text-[#f06445]">the process.</span>
          </h1>

          <p
            className="mb-0 mt-8 max-w-[440px] text-[14px] leading-[1.9] text-[#9c9b98]"
            data-motion="copy"
          >
            The project you&apos;re looking for isn&apos;t available. It may
            have been removed, unpublished, or the address might be incorrect.
          </p>

          <div
            className="mt-10 flex flex-wrap items-center gap-6"
            data-reveal
          >
            <Link
              href="/projects"
              className="group inline-flex min-h-12 items-center gap-3 bg-[#f06445] px-5 text-[10px] font-bold uppercase tracking-[0.07em] text-[#171717] transition-colors hover:bg-[#ff7654]"
            >
              Browse all projects
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/"
              className="group inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.07em] text-[#aaa7a1] transition-colors hover:text-white"
            >
              <ArrowLeft
                size={13}
                className="transition-transform group-hover:-translate-x-1"
                aria-hidden="true"
              />
              Back home
            </Link>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5 max-[500px]:mt-20">
          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#77736e]">
            Muhammad Bilal / Portfolio
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#77736e]">
            Error 404
          </span>
        </div>
      </section>
    </main>
  );
}
