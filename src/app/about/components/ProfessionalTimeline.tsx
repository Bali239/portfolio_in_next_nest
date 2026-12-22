
import type { EducationContent, ExperienceContent } from '@/lib/api/portfolio-content';
import { EducationSection } from './EducationSection';
import { formatDate, hasText, sortExperience } from './about-utils';
import { SectionHeading } from './SectionHeading';

function dateLabel(item: ExperienceContent) {
  const start = formatDate(item.startDate);
  const end = item.currentlyWorking ? 'Present' : formatDate(item.endDate);

  if (start && end) return `${start} – ${end}`;
  if (start) return `${start} – ${item.currentlyWorking ? 'Present' : ''}`.trim();
  return end || '';
}

function ExperienceEntry({ item }: { item: ExperienceContent }) {
  const responsibilities = item.responsibilities?.filter(hasText) ?? [];
  const technologies = item.technologies?.filter(hasText) ?? [];

  const description = item.description?.trim();
  const company = item.company?.trim();
  const position = item.position?.trim();
  const location = item.location?.trim();
  const employmentType = item.employmentType?.trim();

  const hasDetails = Boolean(
    description || responsibilities.length || technologies.length,
  );

  return (
    <li
      className="relative grid grid-cols-[minmax(120px,.36fr)_minmax(0,1fr)] gap-8 pb-11 pl-7 last:pb-0 max-[600px]:grid-cols-1 max-[600px]:gap-3 max-[600px]:pb-9"
      data-reveal
    >
      <span
        className={`absolute -left-[4.5px] top-1.5 h-2 w-2 rounded-full border ${
          item.currentlyWorking
            ? 'border-[#f06445] bg-[#f06445]'
            : 'border-white/30 bg-[#171717]'
        }`}
        aria-hidden="true"
      />

      <div className="pt-1">
        <p className="m-0 font-mono text-[10px] uppercase leading-relaxed tracking-[.06em] text-[#85817b]">
          {dateLabel(item) || employmentType || 'Experience'}
        </p>

        {item.currentlyWorking && (
          <span className="mt-2 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[.08em] text-[#f06445]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f06445]" aria-hidden="true" />
            Current role
          </span>
        )}
      </div>

      <div className="min-w-0">
        <h3 className="m-0 wrap-break-word text-[clamp(18px,2vw,23px)] font-semibold leading-snug tracking-[-.04em] text-[#e7e2db]">
          {position || company}
        </h3>

        {company && position && (
          <p className="mb-0 mt-2 text-[13px] font-medium text-[#f06445]">
            {company}
          </p>
        )}

        {location && (
          <p className="mb-0 mt-1 text-[11px] text-[#85817b]">
            {location}
          </p>
        )}

        {employmentType && (
          <span className="mt-3 inline-flex border border-white/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[.06em] text-[#99958f]">
            {employmentType}
          </span>
        )}

        {hasDetails && (
          <details className="timeline-details group mt-4 max-w-[760px] border-t border-white/10 pt-3">
            <summary className="flex w-fit cursor-pointer list-none items-center gap-3 py-1 text-[10px] font-semibold uppercase tracking-[.08em] text-[#aaa7a1] transition-colors hover:text-[#f06445] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f06445] [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Explore responsibilities</span>
              <span className="hidden group-open:inline">Close details</span>
              <span
                className="text-[15px] font-normal text-[#f06445] transition-transform duration-200 group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>

            <div className="space-y-4 pt-4 text-[12px] leading-[1.9] text-[#99958f]">
              {description && (
                <p className="m-0 whitespace-pre-line">{description}</p>
              )}

              {responsibilities.length > 0 && (
                <div>
                  <p className="mb-2 font-mono text-[9px] font-semibold uppercase tracking-[.1em] text-[#77736d]">
                    Responsibilities
                  </p>

                  <ul className="m-0 list-none space-y-2 p-0">
                    {responsibilities.map((responsibility, index) => (
                      <li
                        className="flex gap-3"
                        key={`${item.id}-responsibility-${index}`}
                      >
                        <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[#f06445]" aria-hidden="true" />
                        <span>{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {technologies.length > 0 && (
                <div>
                  <p className="mb-2 font-mono text-[9px] font-semibold uppercase tracking-[.1em] text-[#77736d]">
                    Technologies
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {technologies.map((technology, index) => (
                      <span
                        className="border border-white/10 px-2.5 py-1 text-[10px] text-[#aaa7a1]"
                        key={`${item.id}-technology-${index}`}
                      >
                        {technology.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </details>
        )}
      </div>
    </li>
  );
}

export function ProfessionalTimeline({
  experience,
  education,
}: {
  experience: ExperienceContent[];
  education: EducationContent[];
}) {
  const entries = sortExperience(
    experience.filter(
      (item) => hasText(item.position) || hasText(item.company),
    ),
  );

  const hasEducation = education.some(
    (item) => hasText(item.degree) || hasText(item.institution),
  );

  if (!entries.length && !hasEducation) return null;

  return (
    <section
      id="journey"
      className="scroll-mt-24 border-t border-white/10 py-[clamp(64px,9vw,112px)]"
      aria-labelledby="journey-title"
    >
      <SectionHeading
        eyebrow="Work and learning"
        title="Professional journey"
        id="journey-title"
      />

      {entries.length > 0 && (
        <div className="mt-10">
          <div className="mb-7 flex items-center justify-between gap-4">
            <h3 className="m-0 text-[12px] font-semibold uppercase tracking-[.08em] text-[#e7e2db]">
              Experience
            </h3>

            <span className="font-mono text-[9px] text-[#77736e]">
              {String(entries.length).padStart(2, '0')} {entries.length === 1 ? 'position' : 'positions'}
            </span>
          </div>

          <ol className="m-0 list-none border-l border-white/12 p-0">
            {entries.map((item) => (
              <ExperienceEntry key={item.id} item={item} />
            ))}
          </ol>
        </div>
      )}

      {hasEducation && <EducationSection items={education} />}
    </section>
  );
}
