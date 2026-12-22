import type { TestimonialContent } from '@/lib/api/portfolio-content';
import { SectionHeading } from './SectionHeading';
import { hasText } from './about-utils';

export function TestimonialsSection({ testimonials }: { testimonials: TestimonialContent[] }) {
  const items = testimonials.filter((item) => hasText(item.content));
  if (!items.length) return null;

  return (
    <section id="testimonials" className="scroll-mt-8 py-16 max-[700px]:py-12" aria-labelledby="testimonials-title">
      <SectionHeading eyebrow="In their words" title="Testimonials" id="testimonials-title" />
      <div className="grid grid-cols-2 gap-x-10 gap-y-0 max-[760px]:grid-cols-1" data-reveal>
        {items.map((item) => <figure className="m-0 border-t border-white/10 py-6" key={item.id}>
          <blockquote className="m-0 max-w-155 text-[clamp(18px,2.4vw,25px)] leading-[1.55] tracking-tight text-[#e4dfd8]">“{item.content?.trim()}”</blockquote>
          <figcaption className="mt-5 font-mono text-[9px] uppercase leading-[1.8] tracking-[.07em] text-[#97938d]">{[item.clientName, item.designation, item.company].filter(Boolean).join(' · ')}</figcaption>
        </figure>)}
      </div>
    </section>
  );
}