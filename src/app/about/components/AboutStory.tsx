import type { ProfileContent } from '@/lib/api/portfolio-content';
import { biographyText, splitParagraphs } from './about-utils';
import { SectionHeading } from './SectionHeading';

export function AboutStory({ profile }: { profile?: ProfileContent }) {
  const biography = biographyText(profile);
  if (!biography) return null;
  const paragraphs = splitParagraphs(biography);
  const [statement, ...details] = paragraphs;

  return (
    <section id="story" className="scroll-mt-8 py-16 max-[700px]:py-12" aria-labelledby="story-title">
      <SectionHeading eyebrow="The person behind the work" title="My story" id="story-title" />
      <div className={`${details.length ? 'grid grid-cols-[minmax(0,.62fr)_minmax(0,1.38fr)] gap-8 max-[700px]:grid-cols-1 max-[700px]:gap-5' : 'max-w-190'}`}>
        <p className="m-0 max-w-85 whitespace-pre-line border-l-2 border-[#f06445] pl-5 text-[clamp(20px,2.7vw,30px)] font-medium leading-[1.35] tracking-[-.035em] text-[#e7e2db]" data-reveal>{statement}</p>
        {details.length > 0 && <div className="space-y-5 text-[14px] leading-[1.9] text-[#aaa7a1]" data-reveal>
          {details.map((paragraph, index) => <p className="m-0 whitespace-pre-line" key={`${index}-${paragraph.slice(0, 32)}`}>{paragraph}</p>)}
        </div>}
      </div>
    </section>
  );
}