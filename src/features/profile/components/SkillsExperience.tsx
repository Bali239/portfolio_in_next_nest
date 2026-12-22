'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { SkillContent } from '@/lib/api/portfolio-content';

function SkillLogo({ name, logo, large = false }: { name: string; logo?: string; large?: boolean }) {
  const [failed, setFailed] = useState(false);
  return <span className={`grid shrink-0 place-items-center overflow-hidden border border-white/10 bg-white/4 text-[#f06445] ${large ? 'size-16' : 'size-12'}`}>
    {logo && !failed ? <Image src={logo} alt={`${name} logo`} width={large ? 64 : 48} height={large ? 64 : 48} unoptimized loading="lazy" decoding="async" onError={() => setFailed(true)} className="size-full object-contain p-2" /> : <span aria-hidden="true" className={`font-mono font-bold ${large ? 'text-2xl' : 'text-lg'}`}>{name.trim().charAt(0).toUpperCase()}</span>}
  </span>;
}

export function SkillsExperience({ items, unavailable = false }: { items: SkillContent[]; unavailable?: boolean }) {
  const [category, setCategory] = useState('All Skills');
  const [selectedSkill, setSelectedSkill] = useState<SkillContent | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const publishedSkills = items.filter((item) => item.isPublished === true);
  const categories = [...new Set(publishedSkills.map((item) => item.category?.trim()).filter((value): value is string => Boolean(value)))];
  const filteredSkills = category === 'All Skills' ? publishedSkills : publishedSkills.filter((item) => item.category === category);
  const selectedConcepts = selectedSkill?.concepts ?? [];
  const selectedProjects = selectedSkill?.projects ?? [];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedSkill && !dialog.open) dialog.showModal();
    if (!selectedSkill && dialog.open) dialog.close();
  }, [selectedSkill]);

  return <>
    {publishedSkills.length > 0 ? <>
      <nav className="mb-6 flex flex-wrap gap-2" aria-label="Filter skills by category">
        {['All Skills', ...categories].map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`min-h-10 border px-3 text-[10px] font-bold uppercase tracking-[0.06em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445] ${category === item ? 'border-[#f06445] bg-[#f06445] text-[#171717]' : 'border-white/15 text-[#aaa7a1] hover:border-white/35 hover:text-[#f4f2ee]'}`}>{item}</button>)}
      </nav>
      {filteredSkills.length ? <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {filteredSkills.map((skill) => {
          const concepts = skill.concepts ?? [];
          const projects = skill.projects ?? [];
          return <button key={skill.id} type="button" onClick={() => setSelectedSkill(skill)} aria-label={`View details for ${skill.name}`} className="group flex min-h-52 min-w-0 flex-col border border-white/10 bg-[#1c1c1b] p-5 text-left transition duration-200 hover:-translate-y-0.5 hover:border-[#f06445]/60 hover:bg-[#20201f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445]">
          <span className="flex w-full items-start justify-between gap-4">
            <SkillLogo name={skill.name} logo={skill.logo} />
            {skill.featured && <span className="border border-[#f06445]/35 px-2 py-1 font-mono text-[9px] uppercase tracking-wide text-[#f28a73]">Featured</span>}
          </span>
          <span className="mt-5 flex min-w-0 flex-wrap items-center gap-2">
            <span className="wrap-break-word text-[17px] font-bold text-[#f4f2ee]">{skill.name}</span>
            {skill.proficiency && <span className="border border-white/15 px-2 py-1 text-[9px] text-[#c5c2bc]">{skill.proficiency}</span>}
          </span>
          {skill.description && <span className="mt-2 line-clamp-2 text-[12px] leading-[1.7] text-[#9c9b98]">{skill.description}</span>}
          <span className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-4 font-mono text-[9px] uppercase tracking-wide text-[#777773]">
            {skill.experience && <span>{skill.experience}</span>}
            {concepts.length > 0 && <span>{concepts.slice(0, 3).join(' · ')}{concepts.length > 3 ? ` +${concepts.length - 3}` : ''}</span>}
            {projects.length > 0 && <span>{projects.length} {projects.length === 1 ? 'project' : 'projects'}</span>}
          </span>
        </button>;
        })}
      </div> : <p className="border border-white/10 px-5 py-8 text-sm text-[#9c9b98]" role="status">No skills match this category.</p>}
    </> : <p className="border border-white/10 px-5 py-8 text-sm text-[#9c9b98]" role={unavailable ? 'alert' : 'status'}>{unavailable ? 'Skills are temporarily unavailable. Please try again later.' : 'No published skills to display yet.'}</p>}

    <dialog ref={dialogRef} onCancel={() => setSelectedSkill(null)} onClick={(event) => { if (event.target === event.currentTarget) setSelectedSkill(null); }} aria-labelledby="skill-detail-title" className="m-auto max-h-[min(88vh,48rem)] w-[min(42rem,calc(100vw-2rem))] overflow-y-auto border border-white/15 bg-[#1c1c1b] p-0 text-[#f4f2ee] shadow-2xl backdrop:bg-black/75">
      {selectedSkill && <article className="p-6 sm:p-8">
        <header className="flex items-start justify-between gap-5 border-b border-white/10 pb-6">
          <div className="flex min-w-0 items-center gap-4"><SkillLogo name={selectedSkill.name} logo={selectedSkill.logo} large /><div className="min-w-0">{selectedSkill.category && <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#f06445]">{selectedSkill.category}</p>}<h2 id="skill-detail-title" className="m-0 wrap-break-word text-2xl font-bold">{selectedSkill.name}</h2></div></div>
          <button type="button" autoFocus onClick={() => setSelectedSkill(null)} aria-label="Close skill details" className="grid size-10 shrink-0 place-items-center border border-white/15 text-[#c5c2bc] transition-colors hover:border-[#f06445] hover:text-white focus-visible:outline-2 focus-visible:outline-[#f06445]"><X size={17} aria-hidden="true" /></button>
        </header>
        <div className="flex flex-wrap gap-2 py-5">
          {selectedSkill.proficiency && <span className="border border-[#f06445]/40 px-3 py-2 text-xs text-[#f28a73]">{selectedSkill.proficiency}</span>}
          {selectedSkill.experience && <span className="border border-white/15 px-3 py-2 text-xs text-[#c5c2bc]">{selectedSkill.experience}</span>}
          {selectedSkill.featured && <span className="border border-white/15 px-3 py-2 text-xs text-[#c5c2bc]">Featured</span>}
        </div>
        {selectedSkill.description && <p className="m-0 whitespace-pre-line text-sm leading-7 text-[#c5c2bc]">{selectedSkill.description}</p>}
        {selectedConcepts.length > 0 && <section className="mt-7"><h3 className="mb-3 font-mono text-[10px] uppercase tracking-widest text-[#f06445]">Concepts and tools</h3><ul className="m-0 flex list-none flex-wrap gap-2 p-0">{selectedConcepts.map((concept) => <li key={concept} className="border border-white/10 px-3 py-2 text-xs text-[#c5c2bc]">{concept}</li>)}</ul></section>}
        {selectedProjects.length > 0 && <section className="mt-7 border-t border-white/10 pt-5"><h3 className="mb-3 font-mono text-[10px] uppercase tracking-widest text-[#f06445]">Related projects</h3><ul className="m-0 list-none divide-y divide-white/10 p-0">{selectedProjects.map((project) => <li key={project.id}><Link className="group flex min-h-12 items-center justify-between gap-4 py-3 text-sm text-[#d3d0ca] transition-colors hover:text-white" href={`/projects/${encodeURIComponent(project.slug || project.id)}`} onClick={() => setSelectedSkill(null)}>{project.name}<ArrowUpRight size={15} aria-hidden="true" className="shrink-0 text-[#f06445] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link></li>)}</ul></section>}
      </article>}
    </dialog>
  </>;
}
