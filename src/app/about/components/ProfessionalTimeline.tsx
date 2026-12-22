import type { EducationContent, ExperienceContent } from '@/lib/api/portfolio-content';
import { EducationSection } from './EducationSection';
import { formatDate, hasText, sortExperience } from './about-utils';
import { SectionHeading } from './SectionHeading';

function dateLabel(item: ExperienceContent) {
  const start = formatDate(item.startDate);
  const end = item.currentlyWorking ? 'Present' : formatDate(item.endDate);
  return [start, end].filter(Boolean).join(' – ');
}

function ExperienceEntry({ item }: { item: ExperienceContent }) {
  const responsibilities = item.responsibilities?.filter(hasText) ?? [];
  const technologies = item.technologies?.filter(hasText) ?? [];
  const hasDetails = Boolean(item.description?.trim() || responsibilities.length || technologies.length);

  return (
    <li className="relative grid grid-cols-[minmax(110px,.35fr)_minmax(0,1fr)] gap-7 pb-9 pl-6 last:pb-0 max-[560px]:grid-cols-1 max-[560px]:gap-2" data-reveal>
      <span className="absolute -left-[4px] top-1.5 h-[7px] w-[7px] rounded-full bg-[#f06445]" aria-hidden="true" />
      <p className="m-0 font-mono text-[9px] uppercase tracking-[.06em] text-[#85817b]">{dateLabel(item) || item.employmentType || 'Experience'}</p>
      <div className="min-w-0">
        <h3 className="m-0 wrap-break-word text-[19px] font-semibold tracking-[-.035em]">{item.position || item.company}</h3>
        {item.company.trim() && <p className="mb-0 mt-1 text-[12px] text-[#f06445]">{item.company}{item.location?.trim() ? ` · ${item.location.trim()}` : ''}</p>}
        {item.employmentType?.trim() && <p className="mb-0 mt-2 font-mono text-[9px] uppercase tracking-[.06em] text-[#77736d]">{item.employmentType}{item.currentlyWorking ? ' · Current' : ''}</p>}
        {hasDetails && <details className="group mt-3 max-w-[760px]">
          <summary className="w-fit cursor-pointer list-none py-1 text-[10px] font-bold uppercase tracking-[.06em] text-[#aaa7a1] marker:hidden transition-colors hover:text-[#f06445] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f06445]">
            <span className="group-open:hidden">Read details <span aria-hidden="true">+</span></span>
            <span className="hidden group-open:inline">Hide details <span aria-hidden="true">−</span></span>
          </summary>
          <div className="pt-3 text-[12px] leading-[1.8] text-[#99958f]">
            {item.description?.trim() && <p className="mb-3 mt-0 whitespace-pre-line">{item.description.trim()}</p>}
            {responsibilities.length > 0 && <ul className="mb-3 mt-0 list-disc space-y-1 pl-4">{responsibilities.map((responsibility, index) => <li key={`${item.id}-responsibility-${index}`}>{responsibility}</li>)}</ul>}
            {technologies.length > 0 && <p className="mb-0 mt-0 text-[10px] text-[#77736d]">{technologies.join(' · ')}</p>}
          </div>
        </details>}
      </div>
    </li>
  );
}

export function ProfessionalTimeline({ experience, education }: { experience: ExperienceContent[]; education: EducationContent[] }) {
  const entries = sortExperience(experience.filter((item) => hasText(item.position) || hasText(item.company)));
  if (!entries.length && !education.length) return null;

  return (
    <section id="journey" className="scroll-mt-8 py-16 max-[700px]:py-12" aria-labelledby="journey-title">
      <SectionHeading eyebrow="Work and learning" title="Professional journey" id="journey-title" />
      {entries.length > 0 && <ol className="m-0 list-none border-l border-white/12 p-0">
        {entries.map((item) => <ExperienceEntry key={item.id} item={item} />)}
      </ol>}
      <EducationSection items={education} />
    </section>
  );
}