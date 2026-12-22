import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';
import type { ContactContent, ProfileContent } from '@/lib/api/portfolio-content';

export function AboutContact({ profile, contact }: { profile?: ProfileContent; contact?: ContactContent }) {
  const email = contact?.email?.trim() || profile?.email?.trim();
  const validEmail = email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : undefined;
  const availability = profile?.availabilityStatus?.trim() || contact?.availabilityMessage?.trim();
  const currentPosition = [contact?.currentRole?.trim(), contact?.currentCompany?.trim()].filter(Boolean).join(' · ');

  return (
    <section id="contact" className="scroll-mt-8 mt-16 border-y border-white/12 py-10 max-[700px]:mt-10 max-[700px]:py-8" aria-labelledby="contact-title" data-reveal>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-8 max-[700px]:grid-cols-1 max-[700px]:items-start">
        <div>
          <p className="mb-4 font-mono text-[9px] font-semibold uppercase tracking-[.13em] text-[#f06445]">Let’s build something meaningful</p>
          <h2 id="contact-title" className="m-0 max-w-200 text-[clamp(34px,6vw,72px)] font-bold leading-[.98] tracking-[-.065em]">Have an idea worth building? Let’s make it happen<span className="text-[#f06445]">.</span></h2>
          {(availability || currentPosition || contact?.currentlyWorking !== undefined) && <p className="mb-0 mt-5 text-[12px] leading-[1.8] text-[#99958f]">
            {availability || (contact?.currentlyWorking ? 'Currently working' : 'Open to a conversation')}
            {currentPosition && <><span className="px-2 text-[#625e58]">/</span>{currentPosition}</>}
          </p>}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link className="inline-flex min-h-12 items-center gap-3 bg-[#f06445] px-5 text-[10px] font-extrabold uppercase tracking-[.08em] text-[#191817] transition-colors hover:bg-[#ff795a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f06445]" href="/contact">Contact me <ArrowUpRight size={15} aria-hidden="true" /></Link>
          {validEmail && <a className="inline-flex min-h-12 items-center gap-2 border border-white/15 px-4 text-[10px] font-bold uppercase tracking-[.08em] text-[#e2ded7] transition-colors hover:border-[#f06445] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f06445]" href={`mailto:${validEmail}`}><Mail size={14} aria-hidden="true" />Email</a>}
        </div>
      </div>
    </section>
  );
}