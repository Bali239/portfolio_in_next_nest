import type { EducationContent } from '@/lib/api/portfolio-content';
import { formatDate, hasText, sortEducation } from './about-utils';

function period(item: EducationContent) {
  const start = formatDate(item.startDate);
  const end = formatDate(item.endDate);
  return [start, end].filter(Boolean).join(' – ');
}

export function EducationSection({ items }: { items: EducationContent[] }) {
  const entries = sortEducation(items.filter((item) => hasText(item.degree) || hasText(item.institution)));
  if (!entries.length) return null;

  return (
    <div className="mt-12 border-t border-white/10 pt-7" data-reveal>
      <h3 className="mb-5 font-mono text-[10px] font-semibold uppercase tracking-[.12em] text-[#f06445]">Education</h3>
      <ol className="m-0 list-none border-l border-white/12 p-0">
        {entries.map((item) => <li className="relative grid grid-cols-[minmax(110px,.35fr)_minmax(0,1fr)] gap-7 pb-7 pl-6 last:pb-0 max-[560px]:grid-cols-1 max-[560px]:gap-2" key={item.id}>
          <span className="absolute -left-1 top-1.5 h-1.75 w-1.75 rounded-full bg-[#f06445]" aria-hidden="true" />
          <p className="m-0 font-mono text-[9px] uppercase tracking-[.06em] text-[#85817b]">{period(item) || 'Education'}</p>
          <div>
            <h4 className="m-0 wrap-break-word text-[17px] font-semibold tracking-[-.03em]">{item.degree?.trim() || item.fieldOfStudy?.trim() || item.institution}</h4>
            {hasText(item.institution) && <p className="mb-0 mt-1 text-[12px] text-[#f06445]">{item.institution}</p>}
            {item.grade?.trim() && <p className="mb-0 mt-2 text-[10px] text-[#85817b]">{item.grade}</p>}
            {item.description?.trim() && <p className="mb-0 mt-3 max-w-170 whitespace-pre-line text-[12px] leading-[1.75] text-[#99958f]">{item.description.trim()}</p>}
          </div>
        </li>)}
      </ol>
    </div>
  );
}