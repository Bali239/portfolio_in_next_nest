
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, RefreshCw } from 'lucide-react';

export default function ProjectsError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [retrying, setRetrying] = useState(false);

  function handleRetry() {
    if (retrying) return;

    setRetrying(true);
    reset();
  }

  return (
    <main className="min-h-screen">
      <div className="about-container">
        <section
          className="flex min-h-[calc(100svh-90px)] flex-col justify-center pb-24 pt-12"
          role="alert"
          aria-labelledby="projects-error-title"
        >
          <div className="max-w-[850px]">
            <p className="mb-7 flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f06445]">
              <span className="h-px w-7 bg-[#f06445]" aria-hidden="true" />
              Projects / Something went wrong
            </p>

            <h1
              id="projects-error-title"
              className="m-0 text-[clamp(46px,8vw,96px)] font-extrabold leading-[0.9] tracking-[-0.085em]"
            >
              A small
              <br />
              <span className="text-[#f06445]">setback.</span>
            </h1>

            <p className="mb-0 mt-8 max-w-[440px] text-[14px] leading-[1.9] text-[#9c9b98]">
              The project collection couldn&apos;t be loaded right now. This
              might be a temporary issue. Please try again.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={handleRetry}
                disabled={retrying}
                className="group inline-flex min-h-12 items-center gap-3 bg-[#f06445] px-5 text-[10px] font-bold uppercase tracking-[0.07em] text-[#171717] transition-colors hover:bg-[#ff7654] disabled:cursor-wait disabled:opacity-60"
              >
                <RefreshCw
                  size={14}
                  className={retrying ? 'animate-spin' : 'transition-transform group-hover:rotate-45'}
                  aria-hidden="true"
                />
                {retrying ? 'Retrying...' : 'Try again'}
              </button>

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

            <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#77736e]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f06445]" />
              Connection interrupted
            </span>
          </div>
        </section>
      </div>
    </main>
  );
}
