import { ArrowUpRight } from 'lucide-react';
import type { SocialLinkContent } from '@/lib/api/portfolio-content';
import { isSafeHref } from './about-utils';
import { SectionHeading } from './SectionHeading';

export function SocialLinksSection({ items }: { items: SocialLinkContent[] }) {
  const links = items.filter((item) => isSafeHref(item.url) && (item.label?.trim() || item.platform?.trim()));
  if (!links.length) return null;

  return (
    <section id="elsewhere" className="scroll-mt-8 py-16 max-[700px]:py-12" aria-labelledby="elsewhere-title">
      <SectionHeading eyebrow="Find me online" title="Elsewhere" id="elsewhere-title" />
      <ul className="m-0 grid list-none grid-cols-2 gap-x-8 p-0 max-[560px]:grid-cols-1" data-reveal>
        {links.map((item) => <li className="border-t border-white/10" key={item.id}>
          <a className="group flex min-h-14 items-center justify-between gap-4 py-3 text-[13px] font-semibold text-[#d8d3cc] transition-colors hover:text-[#f06445] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445]" href={item.url} target="_blank" rel="noreferrer">
            <span>{item.label?.trim() || item.platform}</span><ArrowUpRight size={15} className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </li>)}
      </ul>
    </section>
  );
}