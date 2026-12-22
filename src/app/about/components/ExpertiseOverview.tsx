import { Check } from 'lucide-react';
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

      {/* Services Grid */}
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

          <ol
            className={`m-0 grid list-none grid-cols-1 gap-3 p-0 ${
              listedServices.length === 1 ? '' : 'md:grid-cols-2'
            }`}
          >
            {listedServices.map((service, index) => {
              const features = (service.features ?? [])
                .flatMap((feature) => feature.split(/\r?\n/))
                .map((feature) => feature.trim())
                .filter(hasText);

              return (
                <li
                  key={service.id}
                  className="flex flex-col justify-between border border-white/10 bg-[#1e1e1d] p-6 transition-all duration-300 hover:border-[#f06445]/50 hover:bg-[#242423] sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[10px] font-semibold text-[#f06445]">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      {features.length > 0 && (
                        <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#77736d]">
                          {String(features.length).padStart(2, '0')}{' '}
                          {features.length === 1 ? 'feature' : 'features'}
                        </span>
                      )}
                    </div>

                    <h4 className="mb-0 mt-4 text-[20px] font-bold leading-snug tracking-[-0.03em] text-[#f4f2ee]">
                      {service.title.trim()}
                    </h4>

                    {hasText(service.description) && (
                      <p className="mb-0 mt-3 text-[13px] leading-[1.8] text-[#9c9b98]">
                        {service.description.trim()}
                      </p>
                    )}
                  </div>

                  {features.length > 0 && (
                    <div className="mt-6 border-t border-white/[0.08] pt-5">
                      <p className="mb-3 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#77736d]">
                        Key deliverables
                      </p>

                      <ul className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-2.5 p-0 sm:grid-cols-2">
                        {features.map((feature, featureIndex) => (
                          <li
                            className="flex items-start gap-2.5 text-[12px] leading-[1.6] text-[#c5c2bc]"
                            key={`${service.id}-${featureIndex}`}
                          >
                            <Check
                              size={13}
                              strokeWidth={2.2}
                              aria-hidden="true"
                              className="mt-1 shrink-0 text-[#f06445]"
                            />
                            <span>{feature.trim()}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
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
