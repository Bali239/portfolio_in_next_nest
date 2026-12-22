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

function ExperienceEntry({
  item,
  defaultOpen = false,
}: {
  item: ExperienceContent;
  defaultOpen?: boolean;
}) {
  const responsibilities = (item.responsibilities ?? [])
    .flatMap((entry) => entry.split(/\r?\n/))
    .map((entry) => entry.trim())
    .filter(hasText);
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
    <li className="relative pb-6 pl-7 last:pb-0" data-reveal>
      <span
        className={`absolute -left-[4.5px] top-6 h-2 w-2 rounded-full border ${
          item.currentlyWorking
            ? 'border-[#f06445] bg-[#f06445] shadow-[0_0_12px_rgba(240,100,69,0.6)]'
            : 'border-white/30 bg-[#171717]'
        }`}
        aria-hidden="true"
      />

      <div className="border border-white/10 bg-[#1e1e1d] p-5 transition-colors duration-300 hover:border-white/20 sm:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(150px,0.34fr)_minmax(0,1fr)] md:gap-8">
          <div className="pt-0.5">
            <p className="m-0 font-mono text-[10px] uppercase leading-relaxed tracking-[0.06em] text-[#85817b]">
              {dateLabel(item) || employmentType || 'Experience'}
            </p>

            {item.currentlyWorking && (
              <span className="mt-2 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-[#f06445]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#f06445]"
                  aria-hidden="true"
                />
                Current role
              </span>
            )}

            {employmentType && (
              <span className="mt-3 block w-fit border border-white/10 bg-white/[0.02] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.06em] text-[#99958f]">
                {employmentType}
              </span>
            )}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="m-0 wrap-break-word text-[clamp(18px,2vw,23px)] font-bold leading-snug tracking-[-0.035em] text-[#f4f2ee]">
                {position || company}
              </h3>

              {location && (
                <span className="font-mono text-[10px] text-[#85817b]">
                  {location}
                </span>
              )}
            </div>

            {company && position && (
              <p className="mb-0 mt-1.5 text-[13px] font-medium text-[#f06445]">
                {company}
              </p>
            )}

            {hasDetails && (
              <details
                open={defaultOpen}
                className="timeline-details group mt-4 border-t border-white/10 pt-3"
              >
                <summary className="flex w-fit cursor-pointer list-none items-center gap-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#aaa7a1] transition-colors hover:text-[#f06445] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f06445] [&::-webkit-details-marker]:hidden">
                  <span className="group-open:hidden">
                    Explore responsibilities
                  </span>
                  <span className="hidden group-open:inline">
                    Hide details
                  </span>
                  <span
                    className="text-[15px] font-normal text-[#f06445] transition-transform duration-200 group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>

                <div className="space-y-4 pt-4 text-[13px] leading-[1.85] text-[#aaa7a1]">
                  {description && (
                    <p className="m-0 whitespace-pre-line">{description}</p>
                  )}

                  {responsibilities.length > 0 && (
                    <div>
                      <p className="mb-2 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-[#77736d]">
                        Responsibilities
                      </p>

                      <ul className="m-0 list-none space-y-2 p-0">
                        {responsibilities.map((responsibility, index) => (
                          <li
                            className="flex gap-3"
                            key={`${item.id}-responsibility-${index}`}
                          >
                            <span
                              className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[#f06445]"
                              aria-hidden="true"
                            />
                            <span>{responsibility}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {technologies.length > 0 && (
                    <div>
                      <p className="mb-2 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-[#77736d]">
                        Technologies
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {technologies.map((technology, index) => (
                          <span
                            className="border border-white/10 bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] text-[#c5c2bc]"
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
        </div>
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
      className="scroll-mt-24 border-t border-white/10 py-[clamp(48px,7vw,80px)]"
      aria-labelledby="journey-title"
    >
      <SectionHeading
        eyebrow="Work and learning"
        title="Professional journey"
        id="journey-title"
        meta={
          entries.length > 0
            ? `${String(entries.length).padStart(2, '0')} ${entries.length === 1 ? 'position' : 'positions'}`
            : undefined
        }
      />

      {entries.length > 0 && (
        <div className="mt-8">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h3 className="m-0 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f06445]">
              Experience
            </h3>
          </div>

          <ol className="m-0 list-none border-l border-white/12 p-0">
            {entries.map((item, index) => (
              <ExperienceEntry
                key={item.id}
                item={item}
                defaultOpen={index === 0}
              />
            ))}
          </ol>
        </div>
      )}

      {hasEducation && <EducationSection items={education} />}
    </section>
  );
}
