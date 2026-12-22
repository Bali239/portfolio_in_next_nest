import type { ServiceContent, SkillContent } from '@/lib/api/portfolio-content';
import { InteractiveSkillGroups } from './InteractiveSkillGroups';
import { SectionHeading } from './SectionHeading';
import { hasText } from './about-utils';

function unique(items: SkillContent[]) {
  return [
    ...new Map(
      items
        .filter((item) => hasText(item.name))
        .map((item) => [item.name.trim().toLowerCase(), item]),
    ).values(),
  ];
}

export function ExpertiseOverview({
  skills,
  services,
}: {
  skills: SkillContent[];
  services: ServiceContent[];
}) {
  const publishedSkills = unique(skills);
  const categories = [
    ...new Set(
      publishedSkills.map((s) => s.category?.trim() || 'Other'),
    ),
  ];

  const listedServices = services.filter((service) =>
    hasText(service.title),
  );

  if (!publishedSkills.length && !listedServices.length) return null;

  return (
    <section
      id="expertise"
      className="scroll-mt-24 border-t border-white/10 py-[clamp(48px,7vw,80px)]"
      aria-labelledby="expertise-title"
    >
      <SectionHeading
        eyebrow="How I contribute"
        title="Expertise"
        id="expertise-title"
        meta={`${String(publishedSkills.length).padStart(2, '0')} skills`}
      />

      {/* Services Bento Grid */}
      {listedServices.length > 0 && (
        <div className="mt-8" data-reveal>
          <div className="mb-4 flex items-center justify-between gap-4">
            <h3 className="m-0 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f06445]">
              What I can help with / Services
            </h3>
            <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#77736e]">
              {String(listedServices.length).padStart(2, '0')} offerings
            </span>
          </div>

          <ol className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-2 lg:grid-cols-3">
            {listedServices.map((service, index) => (
              <li
                key={service.id}
                className="flex flex-col justify-between border border-white/10 bg-[#1e1e1d] p-6 transition-all duration-300 hover:border-[#f06445]/50 hover:bg-[#242423]"
              >
                <div>
                  <span className="font-mono text-[10px] font-semibold text-[#f06445]">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <h4 className="mb-0 mt-4 text-[18px] font-bold leading-snug tracking-[-0.03em] text-[#f4f2ee]">
                    {service.title.trim()}
                  </h4>

                  {hasText(service.description) && (
                    <p className="mb-0 mt-3 text-[13px] leading-[1.8] text-[#9c9b98]">
                      {service.description.trim()}
                    </p>
                  )}
                </div>

                {service.features?.some((feature) => hasText(feature)) && (
                  <ul className="m-0 mt-6 flex list-none flex-wrap gap-1.5 border-t border-white/[0.08] p-0 pt-4">
                    {service.features
                      .filter((feature) => hasText(feature))
                      .map((feature, featureIndex) => (
                        <li
                          className="border border-white/10 bg-white/[0.02] px-2.5 py-1 font-mono text-[9px] text-[#a6a29b]"
                          key={`${service.id}-${featureIndex}`}
                        >
                          {feature.trim()}
                        </li>
                      ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Interactive Skills Bento */}
      {publishedSkills.length > 0 && (
        <div
          className={listedServices.length > 0 ? 'mt-14' : 'mt-10'}
          data-reveal
        >
          <div className="mb-5 flex items-center justify-between gap-4">
            <h3 className="m-0 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f06445]">
              Technical capabilities / Click any skill for details
            </h3>
            <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#77736e]">
              {String(publishedSkills.length).padStart(2, '0')} skills
            </span>
          </div>

          <InteractiveSkillGroups
            skills={publishedSkills}
            categories={categories}
          />
        </div>
      )}
    </section>
  );
}
