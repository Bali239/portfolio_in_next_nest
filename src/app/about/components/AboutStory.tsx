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
      className="scroll-mt-24 border-t border-white/10 py-[clamp(56px,8vw,96px)]"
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
            ? 'grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14'
            : 'max-w-[780px]'
        }`}
      >
        <div className="min-w-0 lg:col-span-5" data-reveal>
          <p className="m-0 border-l-2 border-[#f06445] pl-6 text-[clamp(22px,2.8vw,34px)] font-medium leading-[1.28] tracking-[-0.04em] text-[#edeae4] whitespace-pre-line">
            {statement}
          </p>
        </div>

        {details.length > 0 && (
          <div
            className="min-w-0 max-w-[68ch] space-y-5 text-[14px] leading-[1.9] text-[#aaa7a1] sm:text-[15px] lg:col-span-7"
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
