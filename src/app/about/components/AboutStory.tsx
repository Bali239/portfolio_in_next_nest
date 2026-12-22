
import type { ProfileContent } from '@/lib/api/portfolio-content';
import { biographyText, splitParagraphs } from './about-utils';
import { SectionHeading } from './SectionHeading';

export function AboutStory({ profile }: { profile?: ProfileContent }) {
  const biography = biographyText(profile);
  if (!biography) return null;

  const paragraphs = splitParagraphs(biography);
  const [statement, ...details] = paragraphs;

  return (
    <section
      id="story"
      className="scroll-mt-24 border-t border-white/10 py-[clamp(64px,9vw,112px)]"
      aria-labelledby="story-title"
    >
      <SectionHeading
        eyebrow="The person behind the work"
        title="My story"
        id="story-title"
      />

      <div
        className={`mt-10 ${
          details.length
            ? 'grid grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] gap-[clamp(32px,7vw,104px)] max-[760px]:grid-cols-1 max-[760px]:gap-8'
            : 'max-w-190'
        }`}
      >
        <div className="relative min-w-0" data-reveal>
          <span
            className="mb-5 block font-mono text-[9px] font-semibold uppercase tracking-[.14em] text-[#f06445]"
            aria-hidden="true"
          >
            A little context
          </span>

          <p className="m-0 max-w-120 border-l-2 border-[#f06445] pl-5 text-[clamp(24px,3.5vw,42px)] font-medium leading-[1.2] tracking-[-.045em] text-[#e7e2db] whitespace-pre-line">
            {statement}
          </p>
        </div>

        {details.length > 0 && (
          <div
            className="min-w-0 space-y-6 text-[14px] leading-[1.95] text-[#aaa7a1] max-[760px]:text-[13px]"
            data-reveal
          >
            {details.map((paragraph, index) => (
              <p
                className="m-0 whitespace-pre-line"
                key={`${index}-${paragraph.slice(0, 32)}`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
