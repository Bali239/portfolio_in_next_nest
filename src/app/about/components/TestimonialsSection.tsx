import { Quote } from 'lucide-react';
import type { TestimonialContent } from '@/lib/api/portfolio-content';
import { SectionHeading } from './SectionHeading';
import { hasText } from './about-utils';

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: TestimonialContent[];
}) {
  const items = testimonials.filter((item) => hasText(item.content));

  if (!items.length) return null;

  const isSingle = items.length === 1;

  return (
    <section
      id="testimonials"
      className="scroll-mt-24 border-t border-white/10 py-[clamp(48px,7vw,80px)]"
      aria-labelledby="testimonials-title"
    >
      <SectionHeading
        eyebrow="In their words"
        title="Testimonials"
        id="testimonials-title"
        meta={`${String(items.length).padStart(2, '0')} ${items.length === 1 ? 'quote' : 'quotes'}`}
      />

      <div
        className={`mt-8 grid gap-3 ${
          isSingle ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
        }`}
      >
        {items.map((item, index) => {
          const attribution = [
            item.designation?.trim(),
            item.company?.trim(),
          ].filter(Boolean);

          return (
            <figure
              className={`group relative m-0 flex flex-col justify-between border border-white/10 bg-[#1e1e1d] transition-colors duration-300 hover:border-[#f06445]/50 ${
                isSingle ? 'p-8 sm:p-12' : 'p-6 sm:p-8'
              }`}
              key={item.id}
              data-reveal
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <Quote
                    size={22}
                    strokeWidth={1.3}
                    className="text-[#f06445]"
                    aria-hidden="true"
                  />

                  <span className="font-mono text-[9px] tracking-[0.1em] text-[#625e58]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <blockquote
                  className={`m-0 font-medium leading-[1.55] tracking-[-0.025em] text-[#eae6df] ${
                    isSingle
                      ? 'max-w-[900px] text-[clamp(20px,2.5vw,30px)]'
                      : 'text-[clamp(17px,1.9vw,21px)]'
                  }`}
                >
                  “{item.content?.trim()}”
                </blockquote>
              </div>

              <figcaption className="mt-8 flex items-center gap-3 border-t border-white/[0.08] pt-5">
                <span
                  className="h-7 w-[2px] shrink-0 bg-[#f06445]"
                  aria-hidden="true"
                />

                <div className="min-w-0">
                  {hasText(item.clientName) && (
                    <p className="m-0 text-[13px] font-semibold text-[#f4f2ee]">
                      {item.clientName.trim()}
                    </p>
                  )}

                  {attribution.length > 0 && (
                    <p className="mb-0 mt-0.5 text-[11px] leading-relaxed text-[#85817b]">
                      {attribution.join(' · ')}
                    </p>
                  )}
                </div>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
