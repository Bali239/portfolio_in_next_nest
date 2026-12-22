
import { ArrowUpRight } from 'lucide-react';
import type { SocialLinkContent } from '@/lib/api/portfolio-content';
import { isSafeHref } from './about-utils';
import { SectionHeading } from './SectionHeading';

export function SocialLinksSection({
  items,
}: {
  items: SocialLinkContent[];
}) {
  const links = items.filter(
    (item) =>
      isSafeHref(item.url) &&
      (item.label?.trim() || item.platform?.trim()),
  );

  if (!links.length) return null;

  return (
    <section
      id="elsewhere"
      className="scroll-mt-24 border-t border-white/10 py-[clamp(64px,9vw,112px)]"
      aria-labelledby="elsewhere-title"
    >
      <SectionHeading
        eyebrow="Find me online"
        title="Elsewhere"
        id="elsewhere-title"
      />

      <div className="mt-10" data-reveal>
        <div className="mb-5 flex items-center justify-between gap-4">
          <p className="m-0 text-[12px] text-[#99958f]">
            A few places to connect and follow my work.
          </p>

          <span className="shrink-0 font-mono text-[9px] uppercase tracking-[.08em] text-[#77736d]">
            {String(links.length).padStart(2, '0')} links
          </span>
        </div>

        <ul className="m-0 grid list-none grid-cols-2 gap-x-8 p-0 max-[600px]:grid-cols-1">
          {links.map((item, index) => (
            <li
              className="group border-t border-white/10"
              key={item.id}
            >
              <a
                className="flex min-h-[76px] items-center justify-between gap-5 py-4 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f06445]"
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${item.label?.trim() || item.platform} profile (opens in a new tab)`}
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="font-mono text-[9px] text-[#625e58]">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="min-w-0">
                    <h3 className="m-0 wrap-break-word text-[14px] font-semibold tracking-[-.02em] text-[#d8d3cc] transition-colors group-hover:text-[#f06445]">
                      {item.label?.trim() || item.platform}
                    </h3>

                    {item.platform?.trim() && item.label?.trim() && (
                      <p className="mb-0 mt-1 text-[10px] text-[#77736d]">
                        {item.platform.trim()}
                      </p>
                    )}
                  </div>
                </div>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/10 text-[#85817b] transition-all duration-200 group-hover:border-[#f06445]/50 group-hover:bg-[#f06445]/10 group-hover:text-[#f06445]">
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
