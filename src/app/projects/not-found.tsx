import Link from 'next/link';
import { SiteNav } from '@/components/layout/SiteNav';

export default function ProjectNotFound() {
  return (
    <main className="mx-auto w-[min(1440px,calc(100%-112px))] max-[760px]:w-[calc(100%-36px)]">
      <SiteNav />
      <section className="flex min-h-[260px] flex-col items-start justify-center border-b border-[rgba(244,242,238,0.16)]">
        <p className="mb-[22px] font-mono text-[10px] font-semibold uppercase tracking-[0.11em] text-[#f06445]">404 · Project not found</p>
        <h1 className="mb-3 text-[clamp(30px,5vw,52px)] font-extrabold tracking-[-0.07em]">This project isn&apos;t available.</h1>
        <p className="text-[14px] leading-[1.7] text-[#9c9b98]">It may have been removed or the address may be incorrect.</p>
        <Link className="mt-[14px] inline-flex items-center gap-[9px] border-b border-transparent text-[11px] font-bold hover:border-[#f06445]" href="/projects">
          Browse all projects <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}
