'use client';

import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import type { SkillContent } from '@/lib/api/portfolio-content';
import {
  ExpertiseBar,
  SkillDetailDialog,
  SkillLogo,
} from './SkillDetailDialog';

export function SkillsExperience({
  items,
  unavailable = false,
}: {
  items: SkillContent[];
  unavailable?: boolean;
}) {
  const [category, setCategory] = useState('All Skills');
  const [selectedSkill, setSelectedSkill] = useState<SkillContent | null>(null);

  const publishedSkills = items.filter((item) => item.isPublished === true);
  const categories = [
    ...new Set(
      publishedSkills
        .map((item) => item.category?.trim())
        .filter((value): value is string => Boolean(value)),
    ),
  ];
  const filteredSkills =
    category === 'All Skills'
      ? publishedSkills
      : publishedSkills.filter((item) => item.category === category);

  return (
    <>
      {publishedSkills.length > 0 ? (
        <>
          <nav
            className="mb-6 flex flex-wrap gap-2"
            aria-label="Filter skills by category"
          >
            {['All Skills', ...categories].map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={`min-h-10 border px-3 text-[10px] font-bold uppercase tracking-[0.06em] transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445] ${
                  category === item
                    ? 'border-[#f06445] bg-[#f06445] text-[#171717]'
                    : 'border-white/15 text-[#aaa7a1] hover:border-white/35 hover:text-[#f4f2ee]'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          {filteredSkills.length ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {filteredSkills.map((skill) => (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setSelectedSkill(skill)}
                  aria-label={`View details for ${skill.name}`}
                  className="group flex min-h-[148px] min-w-0 cursor-pointer flex-col justify-between border border-white/10 bg-[#1c1c1b] p-5 text-left transition-all duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#f06445]/60 hover:bg-[#222221] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445]"
                >
                  <div className="w-full">
                    <span className="flex w-full min-w-0 items-center gap-4">
                      <SkillLogo name={skill.name} logo={skill.logo} />
                      <span className="min-w-0 flex-1 wrap-break-word text-lg font-bold text-[#f4f2ee] transition-colors duration-200 group-hover:text-white">
                        {skill.name}
                      </span>
                      {skill.featured && (
                        <span className="shrink-0 font-mono text-[9px] uppercase tracking-wide text-[#f28a73]">
                          Featured
                        </span>
                      )}
                    </span>
                    <ExpertiseBar expertise={skill.expertise} />
                  </div>

                  <span className="mt-4 flex w-full items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[9px] uppercase tracking-[0.08em] text-[#77736d] transition-colors duration-200 group-hover:text-[#c5c2bc]">
                    <span>{skill.category?.trim() || 'Capability'}</span>
                    <span className="inline-flex items-center gap-1 text-[#918e87] transition-colors group-hover:text-[#f06445]">
                      Details
                      <ArrowUpRight
                        size={12}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p
              className="border border-white/10 px-5 py-8 text-sm text-[#9c9b98]"
              role="status"
            >
              No skills match this category.
            </p>
          )}
        </>
      ) : (
        <p
          className="border border-white/10 px-5 py-8 text-sm text-[#9c9b98]"
          role={unavailable ? 'alert' : 'status'}
        >
          {unavailable
            ? 'Skills are temporarily unavailable. Please try again later.'
            : 'No published skills to display yet.'}
        </p>
      )}

      <SkillDetailDialog
        skill={selectedSkill}
        onClose={() => setSelectedSkill(null)}
      />
    </>
  );
}
