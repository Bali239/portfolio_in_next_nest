import { ArrowUpRight } from 'lucide-react';
import { SocialIcon } from '@/components/social/SocialIcon';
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
      className="scroll-mt-24 border-t border-white/10 py-[clamp(48px,7vw,80px)]"
      aria-labelledby="elsewhere-title"
    >
      <SectionHeading
        eyebrow="Find me online"
        title="Elsewhere"
        id="elsewhere-title"
        meta={`${String(links.length).padStart(2, '0')} links`}
      />

      <div className="mt-8" data-reveal>
        <div className="mb-5 flex items-center justify-between gap-4">
          <p className="m-0 text-[13px] text-[#99958f]">
            A few places to connect and follow my work.
          </p>

          <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.08em] text-[#77736d]">
            {String(links.length).padStart(2, '0')} links
          </span>
        </div>

        <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((item) => {
            const title = item.label?.trim() || item.platform;

            return (
              <li key={item.id}>
                <a
                  className="group flex min-h-[82px] items-center justify-between gap-4 border border-white/10 bg-[#1e1e1d] p-5 transition-all duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#f06445]/60 hover:bg-[#242423] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f06445]"
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${title} profile (opens in a new tab)`}
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="grid size-9 shrink-0 place-items-center overflow-hidden border border-white/10 bg-white/[0.03] p-1.5 text-[#c5c2bc] transition-colors group-hover:border-[#f06445]/40 group-hover:text-[#f06445]">
                      <SocialIcon
                        icon={item.icon}
                        platform={item.platform}
                        label={item.label}
                        url={item.url}
                        size={18}
                      />
                    </span>

                    <div className="min-w-0">
                      <h3 className="m-0 truncate text-[15px] font-semibold tracking-[-0.02em] text-[#f4f2ee] transition-colors group-hover:text-white">
                        {title}
                      </h3>

                      {item.platform?.trim() && item.label?.trim() && (
                        <p className="mb-0 mt-1 truncate font-mono text-[9px] uppercase tracking-[0.08em] text-[#85817b]">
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
            );
          })}
        </ul>
      </div>
    </section>
  );
}
