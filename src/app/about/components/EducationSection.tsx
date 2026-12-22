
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
      className="mt-16 border-t border-white/10 pt-9 max-[700px]:mt-12"
      aria-labelledby="education-title"
      data-reveal
    >
      <div className="mb-8 flex items-end justify-between gap-5">
        <div>
          <p className="mb-2 font-mono text-[9px] font-semibold uppercase tracking-[.14em] text-[#f06445]">
            Academic background
          </p>
          <h3
            id="education-title"
            className="m-0 text-[clamp(24px,3vw,34px)] font-semibold leading-tight tracking-[-.045em] text-[#e7e2db]"
          >
            Education
          </h3>
        </div>

        <span className="pb-1 font-mono text-[9px] uppercase tracking-[.1em] text-[#77736e]">
          {String(entries.length).padStart(2, '0')} {entries.length === 1 ? 'qualification' : 'qualifications'}
        </span>
      </div>

      <ol className="m-0 list-none border-l border-white/12 p-0">
        {entries.map((item, index) => {
          const qualification =
            item.degree?.trim() ||
            item.fieldOfStudy?.trim() ||
            item.institution?.trim();

          const dateRange = period(item);

          return (
            <li
              key={item.id}
              className="relative grid grid-cols-[minmax(120px,.36fr)_minmax(0,1fr)] gap-8 pb-10 pl-7 last:pb-0 max-[600px]:grid-cols-1 max-[600px]:gap-3 max-[600px]:pb-8"
            >
              <span
                className="absolute -left-[4.5px] top-1.5 h-2 w-2 rounded-full border border-[#f06445] bg-[#171717]"
                aria-hidden="true"
              />

              <div className="pt-1">
                <p className="m-0 font-mono text-[10px] uppercase leading-relaxed tracking-[.06em] text-[#85817b]">
                  {dateRange || 'Education'}
                </p>
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                  <h4 className="m-0 max-w-150 wrap-break-word text-[clamp(17px,2vw,21px)] font-semibold leading-snug tracking-[-.035em] text-[#e7e2db]">
                    {qualification}
                  </h4>

                  <span className="font-mono text-[9px] text-[#625e58]" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                {hasText(item.institution) && (
                  <p className="mb-0 mt-2 text-[13px] font-medium text-[#f06445]">
                    {item.institution.trim()}
                  </p>
                )}

                {hasText(item.grade) && (
                  <p className="mb-0 mt-3 inline-flex border border-white/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[.06em] text-[#aaa7a1]">
                    {item.grade.trim()}
                  </p>
                )}

                {hasText(item.description) && (
                  <p className="mb-0 mt-4 max-w-170 whitespace-pre-line text-[12px] leading-[1.85] text-[#99958f]">
                    {item.description.trim()}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
