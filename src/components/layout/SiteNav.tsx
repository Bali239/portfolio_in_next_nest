import Link from 'next/link';

export function SiteNav() {
  return (
    <header className="relative z-[5] border-b border-[rgba(244,242,238,0.16)]" data-motion="nav">
      <nav className="grid min-h-[78px] grid-cols-[1fr_auto_1fr] items-center gap-6 max-[760px]:min-h-[68px] max-[760px]:grid-cols-[auto_1fr_auto] max-[760px]:gap-4 max-[420px]:gap-2" aria-label="Primary navigation">
        <Link className="inline-flex w-fit items-baseline text-[19px] font-black tracking-[-0.07em] [&>span]:text-[#f06445]" href="/" aria-label="Bilal, home">
          B<span>.</span>
        </Link>
        <div className="flex items-center gap-[clamp(24px,4vw,64px)] max-[760px]:justify-self-center max-[760px]:gap-[clamp(18px,6vw,34px)]">
          <Link className="relative py-2 text-[10px] font-bold uppercase tracking-[0.1em] after:absolute after:bottom-px after:left-0 after:right-0 after:h-px after:origin-right after:scale-x-0 after:bg-[#f06445] after:transition-transform after:duration-200 hover:after:origin-left hover:after:scale-x-100 max-[760px]:text-[9px]" href="/">Home</Link>
          <Link className="relative py-2 text-[10px] font-bold uppercase tracking-[0.1em] after:absolute after:bottom-px after:left-0 after:right-0 after:h-px after:origin-right after:scale-x-0 after:bg-[#f06445] after:transition-transform after:duration-200 hover:after:origin-left hover:after:scale-x-100 max-[760px]:text-[9px]" href="/projects">Work</Link>
          <Link className="relative py-2 text-[10px] font-bold uppercase tracking-[0.1em] after:absolute after:bottom-px after:left-0 after:right-0 after:h-px after:origin-right after:scale-x-0 after:bg-[#f06445] after:transition-transform after:duration-200 hover:after:origin-left hover:after:scale-x-100 max-[760px]:text-[9px]" href="/about">About</Link>
          
        </div>
        <Link className="justify-self-end inline-flex min-h-9 items-center gap-2.5 border border-[rgba(244,242,238,0.16)] px-[11px] text-[9px] font-bold uppercase tracking-[0.1em] text-[#9c9b98] transition-colors duration-200 hover:border-[#f06445] hover:text-[#f4f2ee] max-[760px]:h-[34px] max-[760px]:w-[34px] max-[760px]:justify-center max-[760px]:border-0 max-[760px]:bg-[#f06445] max-[760px]:px-0 max-[760px]:text-[#f4f2ee] max-[420px]:h-[30px] max-[420px]:w-[30px] [&>span:first-child]:h-[7px] [&>span:first-child]:w-[7px] [&>span:first-child]:shrink-0 [&>span:first-child]:rounded-full [&>span:first-child]:bg-[#f06445] [&>span:first-child]:shadow-[0_0_12px_rgba(240,100,69,0.8)] max-[760px]:[&>span:first-child]:hidden max-[760px]:[&>span:nth-child(2)]:hidden [&>span:last-child]:text-[14px] [&>span:last-child]:text-[#f06445] max-[760px]:[&>span:last-child]:text-[#f4f2ee]" href="/#contact">
          <span aria-hidden="true" />
          <span>Available for opportunities</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </nav>
    </header>
  );
}
