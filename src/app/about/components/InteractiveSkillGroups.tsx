'use client';

import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import type { SkillContent } from '@/lib/api/portfolio-content';
import { SkillDetailDialog } from '@/features/profile/components/SkillDetailDialog';

export function InteractiveSkillGroups({
  groups,
}: {
  groups: Array<[string, SkillContent[]]>;
}) {
  const [selectedSkill, setSelectedSkill] = useState<SkillContent | null>(null);

  return (
    <>
      <div className="grid gap-x-7 gap-y-9 sm:grid-cols-2">
        {groups.map(([category, items]) => (
          <div className="min-w-0 border-t border-white/12 pt-4" key={category}>
            <h4 className="m-0 text-[14px] font-semibold tracking-[-.02em] text-[#e7e2db]">
              {category}
            </h4>

            <ul className="mt-4 flex flex-wrap gap-2 p-0">
              {items.map((item) => (
                <li key={item.id} className="list-none">
                  <button
                    type="button"
                    onClick={() => setSelectedSkill(item)}
                    aria-label={`View details for ${item.name.trim()}`}
                    className="group inline-flex cursor-pointer items-center gap-2 border border-white/10 bg-white/[0.015] px-3 py-2 text-[11px] leading-tight text-[#aaa7a1] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#f06445]/60 hover:bg-[#f06445]/[0.07] hover:text-[#f4f2ee] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445]"
                  >
                    <span>{item.name.trim()}</span>
                    {typeof item.expertise === 'number' && (
                      <span className="font-mono text-[9px] text-[#77736d] transition-colors group-hover:text-[#f06445]">
                        {item.expertise}%
                      </span>
                    )}
                    <ArrowUpRight
                      size={11}
                      aria-hidden="true"
                      className="text-[#625e58] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#f06445]"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <SkillDetailDialog
        skill={selectedSkill}
        onClose={() => setSelectedSkill(null)}
      />
    </>
  );
}
