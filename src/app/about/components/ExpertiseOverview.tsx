import type { ServiceContent, SkillContent } from '@/lib/api/portfolio-content';
import { SectionHeading } from './SectionHeading';
import { hasText } from './about-utils';

function unique(items: SkillContent[]) {
  return [...new Map(items.filter((item) => hasText(item.name)).map((item) => [item.name.trim().toLowerCase(), item])).values()];
}

export function ExpertiseOverview({ skills, services }: { skills: SkillContent[]; services: ServiceContent[] }) {
  const publishedSkills = unique(skills.filter((skill) => skill.name.trim()));
  const groupedSkills = new Map<string, SkillContent[]>();
  publishedSkills.forEach((skill) => {
    const category = skill.category?.trim();
    if (category) groupedSkills.set(category, [...(groupedSkills.get(category) ?? []), skill]);
  });
  const ungrouped = publishedSkills.filter((skill) => !skill.category?.trim());
  const listedServices = services.filter((service) => hasText(service.title));
  if (!publishedSkills.length && !listedServices.length) return null;

  return (
    <section id="expertise" className="scroll-mt-8 py-16 max-[700px]:py-12" aria-labelledby="expertise-title">
      <SectionHeading eyebrow="How I contribute" title="Expertise" id="expertise-title" />
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,.9fr)] gap-12 max-[760px]:grid-cols-1 max-[760px]:gap-9">
        {groupedSkills.size > 0 || ungrouped.length > 0 ? <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2" data-reveal>
          {[...groupedSkills.entries()].map(([category, items]) => <div className="border-t border-white/12 pt-4" key={category}>
            <h3 className="m-0 text-[15px] font-semibold tracking-[-.02em]">{category}</h3>
            <p className="mb-0 mt-3 text-[12px] leading-[1.8] text-[#99958f]">{items.slice(0, 4).map((item) => item.name).join(' · ')}{items.length > 4 ? ' · and more' : ''}</p>
          </div>)}
          {ungrouped.length > 0 && <div className="border-t border-white/12 pt-4">
            <h3 className="m-0 text-[15px] font-semibold tracking-[-.02em]">Technical capabilities</h3>
            <p className="mb-0 mt-3 text-[12px] leading-[1.8] text-[#99958f]">{ungrouped.slice(0, 6).map((item) => item.name).join(' · ')}{ungrouped.length > 6 ? ' · and more' : ''}</p>
          </div>}
        </div> : <div />}
        {listedServices.length > 0 && <div className="border-l border-white/10 pl-8 max-[760px]:border-l-0 max-[760px]:border-t max-[760px]:pl-0 max-[760px]:pt-6" data-reveal>
          <p className="mb-5 font-mono text-[9px] font-semibold uppercase tracking-[.12em] text-[#f06445]">Services</p>
          <ul className="m-0 list-none p-0">
            {listedServices.map((service) => <li className="border-t border-white/10 py-4 first:border-t-0 first:pt-0" key={service.id}>
              <h3 className="m-0 text-[16px] font-semibold tracking-[-.025em]">{service.title}</h3>
              {service.description?.trim() && <p className="mb-0 mt-2 text-[12px] leading-[1.75] text-[#99958f]">{service.description.trim()}</p>}
              {service.features?.length ? <p className="mb-0 mt-2 text-[10px] leading-[1.8] text-[#77736d]">{service.features.filter(Boolean).map((feature, index) => <span key={`${service.id}-${index}`}>{index > 0 ? ' · ' : ''}{feature}</span>)}</p> : null}
            </li>)}
          </ul>
        </div>}
      </div>
    </section>
  );
}