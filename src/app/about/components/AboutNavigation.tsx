
'use client';

import { useEffect, useState } from 'react';

type SectionLink = {
  id: string;
  label: string;
};

export function AboutNavigation({
  sections,
}: {
  sections: SectionLink[];
}) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '');

  useEffect(() => {
    if (!sections.length) return;

    const targets = sections
      .map(({ id }) => document.getElementById(id))
      .filter((target): target is HTMLElement => Boolean(target));

    if (!targets.length) return;

    const visibleSections = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.set(
              entry.target.id,
              entry.boundingClientRect.top
            );
          } else {
            visibleSections.delete(entry.target.id);
          }
        });

        if (visibleSections.size > 0) {
          const currentSection = [...visibleSections.entries()]
            .sort((a, b) => Math.abs(a[1]) - Math.abs(b[1]))[0];

          if (currentSection) {
            setActiveId(currentSection[0]);
          }
        }
      },
      {
        rootMargin: '-18% 0px -68% 0px',
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    targets.forEach((target) => observer.observe(target));

    return () => {
      observer.disconnect();
      visibleSections.clear();
    };
  }, [sections]);

  if (!sections.length) return null;

  return (
    <nav
      aria-label="About page sections"
      className="sticky top-[78px] z-30 -mx-0 border-y border-white/[0.08] bg-[#101010]/90 backdrop-blur-xl max-[760px]:top-[68px]"
    >
      <div className="flex items-center justify-between gap-5">

        {/* Navigation label */}
        <span className="hidden shrink-0 font-mono text-[9px] font-semibold uppercase tracking-[.16em] text-[#f06445] sm:block">
          Explore
        </span>

        {/* Section links */}
        <div className="flex min-w-0 flex-1 items-center gap-6 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-[520px]:gap-5">
          {sections.map(({ id, label }, index) => {
            const isActive = activeId === id;

            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => setActiveId(id)}
                className={`
                  group relative flex shrink-0 items-center gap-2
                  py-2 font-mono text-[10px] font-semibold
                  uppercase tracking-[.08em]
                  transition-colors duration-200
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#f06445]
                  ${
                    isActive
                      ? 'text-[#f2f0ea]'
                      : 'text-[#817e78] hover:text-[#f2f0ea]'
                  }
                `}
              >
                <span
                  className={`text-[9px] transition-colors ${
                    isActive
                      ? 'text-[#f06445]'
                      : 'text-[#55514d] group-hover:text-[#f06445]'
                  }`}
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                {label}

                <span
                  aria-hidden="true"
                  className={`
                    absolute bottom-0 left-0 h-[2px] w-full
                    origin-left bg-[#f06445]
                    transition-transform duration-300
                    ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }
                  `}
                />
              </a>
            );
          })}
        </div>

        {/* Current section indicator */}
        <span className="hidden shrink-0 font-mono text-[9px] uppercase tracking-wider text-[#77736d] lg:block">
          {String(
            Math.max(
              0,
              sections.findIndex(({ id }) => id === activeId) + 1
            )
          ).padStart(2, '0')}
          <span className="px-1 text-[#f06445]">/</span>
          {String(sections.length).padStart(2, '0')}
        </span>
      </div>
    </nav>
  );
}
