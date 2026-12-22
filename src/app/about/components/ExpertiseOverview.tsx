
import type { ServiceContent, SkillContent } from '@/lib/api/portfolio-content';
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

  const groupedSkills = new Map<string, SkillContent[]>();

  publishedSkills.forEach((skill) => {
    const category = skill.category?.trim();

    if (category) {
      groupedSkills.set(category, [
        ...(groupedSkills.get(category) ?? []),
        skill,
      ]);
    }
  });

  const ungrouped = publishedSkills.filter(
    (skill) => !skill.category?.trim(),
  );

  const listedServices = services.filter((service) =>
    hasText(service.title),
  );

  const groups = [
    ...groupedSkills.entries(),
    ...(ungrouped.length
      ? [['Technical capabilities', ungrouped] as [string, SkillContent[]]]
      : []),
  ];

  if (!publishedSkills.length && !listedServices.length) return null;

  return (
    <section
      id="expertise"
      className="scroll-mt-24 border-t border-white/10 py-[clamp(64px,9vw,112px)]"
      aria-labelledby="expertise-title"
    >
      <SectionHeading
        eyebrow="How I contribute"
        title="Expertise"
        id="expertise-title"
      />

      <div className="mt-10 grid grid-cols-[minmax(0,1.1fr)_minmax(280px,.9fr)] gap-[clamp(32px,6vw,88px)] max-[760px]:grid-cols-1">
        {groups.length > 0 && (
          <div className="min-w-0" data-reveal>
            <div className="mb-6 flex items-center justify-between gap-4">
              <h3 className="m-0 text-[12px] font-semibold uppercase tracking-[.08em] text-[#e7e2db]">
                Technical capabilities
              </h3>
              <span className="font-mono text-[9px] text-[#77736e]">
                {String(publishedSkills.length).padStart(2, '0')} skills
              </span>
            </div>

            <div className="grid gap-x-7 gap-y-9 sm:grid-cols-2">
              {groups.map(([category, items]) => (
                <div className="min-w-0 border-t border-white/12 pt-4" key={category}>
                  <h4 className="m-0 text-[14px] font-semibold tracking-[-.02em] text-[#e7e2db]">
                    {category}
                  </h4>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <li
                        key={item.id}
                        className="list-none border border-white/10 px-3 py-2 text-[11px] leading-tight text-[#aaa7a1] transition-colors duration-200 hover:border-[#f06445]/50 hover:text-[#e7e2db]"
                      >
                        {item.name.trim()}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {listedServices.length > 0 && (
          <div
            className={`min-w-0 ${
              groups.length
                ? 'border-l border-white/10 pl-8 max-[760px]:border-l-0 max-[760px]:border-t max-[760px]:pl-0 max-[760px]:pt-8'
                : ''
            }`}
            data-reveal
          >
            <div className="mb-6">
              <p className="mb-2 font-mono text-[9px] font-semibold uppercase tracking-[.14em] text-[#f06445]">
                What I can help with
              </p>
              <h3 className="m-0 text-[20px] font-semibold tracking-[-.035em] text-[#e7e2db]">
                Services
              </h3>
            </div>

            <ol className="m-0 list-none border-t border-white/10 p-0">
              {listedServices.map((service, index) => (
                <li
                  className="border-b border-white/10 py-5 last:border-b-0"
                  key={service.id}
                >
                  <div className="flex items-start gap-4">
                    <span className="pt-1 font-mono text-[9px] text-[#f06445]">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <div className="min-w-0 flex-1">
                      <h4 className="m-0 text-[15px] font-semibold leading-snug tracking-[-.025em] text-[#e7e2db]">
                        {service.title.trim()}
                      </h4>

                      {hasText(service.description) && (
                        <p className="mb-0 mt-2 text-[12px] leading-[1.85] text-[#99958f]">
                          {service.description.trim()}
                        </p>
                      )}

                      {service.features?.some((feature) =>
                        hasText(feature),
                      ) && (
                        <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-2">
                          {service.features
                            .filter((feature) => hasText(feature))
                            .map((feature, featureIndex) => (
                              <li
                                className="list-none font-mono text-[9px] leading-relaxed text-[#77736d]"
                                key={`${service.id}-${featureIndex}`}
                              >
                                <span className="mr-1.5 text-[#f06445]" aria-hidden="true">
                                  /
                                </span>
                                {feature.trim()}
                              </li>
                            ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
