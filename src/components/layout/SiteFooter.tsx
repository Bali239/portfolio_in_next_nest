import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer className="mx-auto flex min-h-19 w-[min(1440px,calc(100%-112px))] items-center justify-between gap-5 border-t border-[rgba(244,242,238,0.12)] text-[9px] font-semibold uppercase tracking-[0.07em] text-[#85837f] max-[1020px]:w-[min(1440px,calc(100%-72px))] max-[760px]:w-[calc(100%-36px)] max-[600px]:flex-wrap max-[600px]:py-5 max-[420px]:w-[calc(100%-28px)]">
      <Link className="inline-flex items-baseline text-[16px] font-black tracking-[-0.06em] text-[#f4f2ee] transition-colors hover:text-white" href="/" aria-label="Muhammad Bilal, home">B<span className="text-[#f06445]">.</span></Link>
      <nav className="flex flex-wrap items-center gap-x-5 gap-y-2" aria-label="Footer navigation">
        <Link className="transition-colors hover:text-[#f06445]" href="/about">About</Link>
        <Link className="transition-colors hover:text-[#f06445]" href="/projects">Work</Link>
        <Link className="group inline-flex items-center gap-1 transition-colors hover:text-[#f06445]" href="/contact">Contact <ArrowUpRight size={12} aria-hidden="true" /></Link>
      </nav>
      <span>© {new Date().getFullYear()}</span>
    </footer>
  );
}