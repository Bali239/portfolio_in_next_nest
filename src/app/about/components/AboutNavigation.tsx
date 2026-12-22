'use client';

import { useEffect, useState } from 'react';

type SectionLink = { id: string; label: string };

export function AboutNavigation({ sections }: { sections: SectionLink[] }) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '');

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id)).filter((target): target is HTMLElement => Boolean(target));
    if (!targets.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];
      if (visible) setActiveId(visible.target.id);
    }, { rootMargin: '-16% 0px -68% 0px', threshold: [0, 0.1, 0.25, 0.5] });

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [sections]);

  if (!sections.length) return null;

  return (
    <nav className="flex flex-wrap gap-x-6 gap-y-1 border-y border-white/10 py-3 max-[520px]:gap-x-4" aria-label="About page sections" data-reveal>
      {sections.map(({ id, label }) => <a
        className={`relative py-2 text-[10px] font-bold uppercase tracking-[.08em] transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-[#f06445] after:transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445] ${activeId === id ? 'text-[#f4f2ee] after:scale-x-100' : 'text-[#918e88] after:scale-x-0 hover:text-[#f4f2ee] hover:after:scale-x-100'}`}
        href={`#${id}`}
        aria-current={activeId === id ? 'location' : undefined}
        key={id}
      >{label}</a>)}
    </nav>
  );
}