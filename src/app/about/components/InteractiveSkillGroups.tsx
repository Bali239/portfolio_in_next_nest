'use client';

import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import type { SkillContent } from '@/lib/api/portfolio-content';
import {
  SkillDetailDialog,
  SkillLogo,
} from '@/features/profile/components/SkillDetailDialog';

export function InteractiveSkillGroups({
  skills,
  categories,
}: {
  skills: SkillContent[];
  categories: string[];
}) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState<SkillContent | null>(null);

  const visibleSkills =
    activeCategory === 'All'
      ? skills
      : skills.filter(
          (skill) =>
            (skill.category?.trim() || 'Other') === activeCategory,
        );

  return (
    <>
      {categories.length > 1 && (
        <nav
          className="mb-6 flex flex-wrap gap-2"
          aria-label="Filter skills by category"
        >
          {['All', ...categories].map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-9 cursor-pointer border px-3.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445] ${
                  isActive
                    ? 'border-[#f06445] bg-[#f06445] text-[#171717]'
                    : 'border-white/15 bg-[#1c1c1b] text-[#aaa7a1] hover:border-white/35 hover:text-[#f4f2ee]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </nav>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {visibleSkills.map((skill) => {
          const expertise =
            typeof skill.expertise === 'number' &&
            Number.isFinite(skill.expertise)
              ? Math.min(100, Math.max(0, skill.expertise))
              : null;

          return (
            <button
              key={skill.id}
              type="button"
              onClick={() => setSelectedSkill(skill)}
              aria-label={`View details for ${skill.name.trim()}`}
              className="group flex min-w-0 cursor-pointer flex-col justify-between border border-white/10 bg-[#1e1e1d] p-5 text-left transition-all duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#f06445]/60 hover:bg-[#242423] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445]"
            >
              <div className="flex w-full items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3.5">
                  <SkillLogo name={skill.name} logo={skill.logo} />
                  <div className="min-w-0">
                    <h4 className="m-0 truncate text-[15px] font-bold tracking-[-0.02em] text-[#f4f2ee] transition-colors group-hover:text-white">
                      {skill.name.trim()}
                    </h4>
                    <p className="mb-0 mt-1 truncate font-mono text-[9px] uppercase tracking-[0.08em] text-[#85817b]">
                      {skill.category?.trim() || 'Capability'}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className="shrink-0 text-[#625e58] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#f06445]"
                />
              </div>

              <div className="mt-5 w-full">
                <div className="flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.08em] text-[#85817b]">
                  <span>
                    {skill.experienceDuration?.trim() || 'Click for details'}
                  </span>
                  {expertise !== null && (
                    <span className="font-semibold text-[#d3d0ca] tabular-nums">
                      {expertise}%
                    </span>
                  )}
                </div>

                {expertise !== null && (
                  <div className="mt-2 h-1 w-full overflow-hidden bg-white/10">
                    <span
                      className="block h-full bg-[#f06445] transition-all duration-500 ease-out"
                      style={{ width: `${expertise}%` }}
                    />
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <SkillDetailDialog
        skill={selectedSkill}
        onClose={() => setSelectedSkill(null)}
      />
    </>
  );
}
