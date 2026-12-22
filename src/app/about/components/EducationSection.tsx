import type { EducationContent } from '@/lib/api/portfolio-content';
import { formatDate, hasText, sortEducation } from './about-utils';

function period(item: EducationContent) {
  const start = formatDate(item.startDate);
  const end = formatDate(item.endDate);

  if (start && end) return `${start} – ${end}`;
  if (start) return `${start} – Present`;
  return end || '';
}

export function EducationSection({ items }: { items: EducationContent[] }) {
  const entries = sortEducation(
    items.filter(
      (item) => hasText(item.degree) || hasText(item.institution),
    ),
  );

  if (!entries.length) return null;

  return (
    <section
      id="education"
      className="mt-14 border-t border-white/10 pt-10 max-[700px]:mt-12"
      aria-labelledby="education-title"
      data-reveal
    >
      <div className="mb-6 flex items-end justify-between gap-5">
        <div>
          <p className="mb-2 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#f06445]">
            Academic background
          </p>
          <h3
            id="education-title"
            className="m-0 text-[clamp(22px,2.8vw,30px)] font-bold leading-tight tracking-[-0.04em] text-[#f4f2ee]"
          >
            Education
          </h3>
        </div>

        <span className="pb-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[#77736e]">
          {String(entries.length).padStart(2, '0')}{' '}
          {entries.length === 1 ? 'qualification' : 'qualifications'}
        </span>
      </div>

      <ol className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-2">
        {entries.map((item, index) => {
          const qualification =
            item.degree?.trim() ||
            item.fieldOfStudy?.trim() ||
            item.institution?.trim();

          const dateRange = period(item);

          return (
            <li
              key={item.id}
              className="flex flex-col justify-between border border-white/10 bg-[#20201f] p-6 transition-colors duration-300 hover:border-white/20"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <p className="m-0 font-mono text-[10px] uppercase tracking-[0.06em] text-[#85817b]">
                    {dateRange || 'Education'}
                  </p>
                  <span
                    className="font-mono text-[9px] text-[#625e58]"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h4 className="mb-0 mt-3 wrap-break-word text-[18px] font-bold leading-snug tracking-[-0.03em] text-[#f4f2ee]">
                  {qualification}
                </h4>

                {hasText(item.institution) && (
                  <p className="mb-0 mt-2 text-[13px] font-medium text-[#f06445]">
                    {item.institution.trim()}
                  </p>
                )}

                {hasText(item.description) && (
                  <p className="mb-0 mt-3 whitespace-pre-line text-[12px] leading-[1.8] text-[#9c9b98]">
                    {item.description.trim()}
                  </p>
                )}
              </div>

              {hasText(item.grade) && (
                <p className="mb-0 mt-5 w-fit border border-white/10 bg-white/[0.02] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.06em] text-[#c5c2bc]">
                  {item.grade.trim()}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
