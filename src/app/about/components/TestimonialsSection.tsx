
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

  return (
    <section
      id="testimonials"
      className="scroll-mt-24 border-t border-white/10 py-[clamp(64px,9vw,112px)]"
      aria-labelledby="testimonials-title"
    >
      <SectionHeading
        eyebrow="In their words"
        title="Testimonials"
        id="testimonials-title"
      />

      <div className="mt-10 grid grid-cols-2 gap-x-12 gap-y-0 max-[760px]:grid-cols-1">
        {items.map((item, index) => {
          const attribution = [
            item.designation?.trim(),
            item.company?.trim(),
          ].filter(Boolean);

          return (
            <figure
              className="group relative m-0 border-t border-white/10 py-7 transition-colors duration-300 hover:border-[#f06445]/35 max-[760px]:py-6"
              key={item.id}
              data-reveal
            >
              <div className="mb-6 flex items-center justify-between">
                <Quote
                  size={21}
                  strokeWidth={1.3}
                  className="text-[#f06445]"
                  aria-hidden="true"
                />

                <span className="font-mono text-[9px] tracking-[.1em] text-[#625e58]">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <blockquote className="m-0 max-w-155 text-[clamp(18px,2.3vw,25px)] font-medium leading-[1.55] tracking-[-.025em] text-[#e4dfd8]">
                “{item.content?.trim()}”
              </blockquote>

              <figcaption className="mt-7 flex items-center gap-3">
                <span
                  className="h-7 w-[2px] shrink-0 bg-[#f06445]"
                  aria-hidden="true"
                />

                <div className="min-w-0">
                  {hasText(item.clientName) && (
                    <p className="m-0 text-[12px] font-semibold text-[#d8d3cc]">
                      {item.clientName.trim()}
                    </p>
                  )}

                  {attribution.length > 0 && (
                    <p className="mb-0 mt-1 text-[10px] leading-relaxed text-[#85817b]">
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
