'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Code2, Image as ImageIcon, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { SkillContent } from '@/lib/api/portfolio-content';

function SkillLogo({ name, logo, large = false }: { name: string; logo?: string | null; large?: boolean }) {
  const [failed, setFailed] = useState(false);
  return <span className={`grid shrink-0 place-items-center overflow-hidden border border-white/10 bg-white/4 text-[#f06445] ${large ? 'size-16' : 'size-12'}`}>
    {logo && !failed ? <Image src={logo} alt={`${name} logo`} width={large ? 64 : 48} height={large ? 64 : 48} unoptimized loading="lazy" decoding="async" onError={() => setFailed(true)} className="size-full object-contain p-2" /> : <Code2 size={large ? 30 : 24} aria-hidden="true" />}
  </span>;
}

function ExpertiseBar({ expertise }: { expertise?: number | null }) {
  const progressRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const value = typeof expertise === 'number' && Number.isFinite(expertise) ? Math.min(100, Math.max(0, expertise)) : null;

  useEffect(() => {
    const element = progressRef.current;
    if (!element) return;
    if (typeof IntersectionObserver === 'undefined') {
      const frame = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div className="mt-4 flex items-center gap-3">
    <div ref={progressRef} role={value === null ? undefined : 'progressbar'} aria-label={value === null ? undefined : 'Expertise'} aria-valuemin={value === null ? undefined : 0} aria-valuemax={value === null ? undefined : 100} aria-valuenow={value ?? undefined} className="h-1.5 min-w-0 flex-1 overflow-hidden bg-white/10">
      {value !== null && <span className="block h-full bg-[#f06445] transition-[width] duration-700 ease-out" style={{ width: `${visible ? value : 0}%` }} />}
    </div>
    <span className="w-12 shrink-0 text-right font-mono text-xs font-semibold tabular-nums text-[#f4f2ee]">{value === null ? 'Not set' : `${value}%`}</span>
  </div>;
}

function formatStartedAt(value?: string | null) {
  if (!value) return null;
  const date = new Date(`${value.slice(0, 10)}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
}

export function SkillsExperience({ items, unavailable = false }: { items: SkillContent[]; unavailable?: boolean }) {
  const [category, setCategory] = useState('All Skills');
  const [selectedSkill, setSelectedSkill] = useState<SkillContent | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const publishedSkills = items.filter((item) => item.isPublished === true);
  const categories = [...new Set(publishedSkills.map((item) => item.category?.trim()).filter((value): value is string => Boolean(value)))];
  const filteredSkills = category === 'All Skills' ? publishedSkills : publishedSkills.filter((item) => item.category === category);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedSkill && !dialog.open) dialog.showModal();
    if (!selectedSkill && dialog.open) dialog.close();
  }, [selectedSkill]);

  return <>
    {publishedSkills.length > 0 ? <>
      <nav className="mb-6 flex flex-wrap gap-2" aria-label="Filter skills by category">
        {['All Skills', ...categories].map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`min-h-10 border px-3 text-[10px] font-bold uppercase tracking-[0.06em] transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445] ${category === item ? 'border-[#f06445] bg-[#f06445] text-[#171717]' : 'border-white/15 text-[#aaa7a1] hover:border-white/35 hover:text-[#f4f2ee]'}`}>{item}</button>)}
      </nav>
      {filteredSkills.length ? <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {filteredSkills.map((skill) => {
          return <button key={skill.id} type="button" onClick={() => setSelectedSkill(skill)} aria-label={`View details for ${skill.name}`} className="group flex min-h-[148px] min-w-0 flex-col justify-between border border-white/10 bg-[#1c1c1b] p-5 text-left transition-all duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#f06445]/60 hover:bg-[#222221] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445]">
          <div className="w-full">
            <span className="flex w-full min-w-0 items-center gap-4">
              <SkillLogo name={skill.name} logo={skill.logo} />
              <span className="min-w-0 flex-1 wrap-break-word text-lg font-bold text-[#f4f2ee] transition-colors duration-200 group-hover:text-white">{skill.name}</span>
              {skill.featured && <span className="shrink-0 font-mono text-[9px] uppercase tracking-wide text-[#f28a73]">Featured</span>}
            </span>
            <ExpertiseBar expertise={skill.expertise} />
          </div>
          <span className="mt-4 flex w-full items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[9px] uppercase tracking-[0.08em] text-[#77736d] transition-colors duration-200 group-hover:text-[#c5c2bc]">
            <span>{skill.category?.trim() || 'Capability'}</span>
            <span className="inline-flex items-center gap-1 text-[#918e87] transition-colors group-hover:text-[#f06445]">
              Details
              <ArrowUpRight size={12} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </span>
        </button>;
        })}
      </div> : <p className="border border-white/10 px-5 py-8 text-sm text-[#9c9b98]" role="status">No skills match this category.</p>}
    </> : <p className="border border-white/10 px-5 py-8 text-sm text-[#9c9b98]" role={unavailable ? 'alert' : 'status'}>{unavailable ? 'Skills are temporarily unavailable. Please try again later.' : 'No published skills to display yet.'}</p>}

    <dialog ref={dialogRef} onCancel={() => setSelectedSkill(null)} onClick={(event) => { if (event.target === event.currentTarget) setSelectedSkill(null); }} aria-labelledby="skill-detail-title" className="skill-dialog m-auto max-h-[calc(100dvh-1rem)] w-[min(48rem,calc(100vw-1rem))] overflow-y-auto border border-white/15 bg-[#1c1c1b] p-0 text-[#f4f2ee] shadow-2xl">
      {selectedSkill && <article className="p-6 sm:p-8">
        <header className="flex items-start justify-between gap-5 border-b border-white/10 pb-6">
          <div className="flex min-w-0 items-center gap-4"><SkillLogo key={selectedSkill.id} name={selectedSkill.name} logo={selectedSkill.logo} large /><div className="min-w-0">{selectedSkill.category && <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#f06445]">{selectedSkill.category}</p>}<h2 id="skill-detail-title" className="m-0 wrap-break-word text-2xl font-bold">{selectedSkill.name}</h2></div></div>
          <button type="button" autoFocus onClick={() => setSelectedSkill(null)} aria-label="Close skill details" className="grid size-10 shrink-0 place-items-center border border-white/15 text-[#c5c2bc] transition-colors hover:border-[#f06445] hover:text-white focus-visible:outline-2 focus-visible:outline-[#f06445]"><X size={17} aria-hidden="true" /></button>
        </header>
        <section className="border-b border-white/10 py-5" aria-label="Skill expertise"><div className="flex items-center justify-between gap-3"><p className="m-0 text-sm font-semibold">Expertise</p><span className="font-mono text-sm tabular-nums text-[#f4f2ee]">{typeof selectedSkill.expertise === 'number' ? `${selectedSkill.expertise}%` : 'Not set'}</span></div><ExpertiseBar expertise={selectedSkill.expertise} /><div className="mt-4 grid gap-2 text-xs text-[#9c9b98] sm:grid-cols-2"><p className="m-0">Started: {formatStartedAt(selectedSkill.startedAt) ?? 'Not specified'}</p><p className="m-0">Time using this skill: {selectedSkill.experienceDuration ?? 'Experience duration not specified'}</p></div></section>
        {selectedSkill.description && <p className="m-0 whitespace-pre-line text-sm leading-7 text-[#c5c2bc]">{selectedSkill.description}</p>}
        {selectedSkill.featured && <p className="mb-0 mt-4 font-mono text-[9px] uppercase tracking-wide text-[#f28a73]">Featured skill</p>}
        {(selectedSkill.concepts?.length ?? 0) > 0 && <section className="mt-7"><h3 className="mb-3 font-mono text-[10px] uppercase tracking-widest text-[#f06445]">Concepts and tools</h3><ul className="m-0 flex list-none flex-wrap gap-2 p-0">{selectedSkill.concepts?.map((concept) => <li key={concept} className="border border-white/10 px-3 py-2 text-xs text-[#c5c2bc]">{concept}</li>)}</ul></section>}
        <section className="mt-7 border-t border-white/10 pt-5"><h3 className="mb-3 font-mono text-[10px] uppercase tracking-widest text-[#f06445]">Projects using {selectedSkill.name}</h3>{(selectedSkill.projects?.length ?? 0) > 0 ? <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">{selectedSkill.projects?.map((project) => <li key={project.id}><Link className="group flex h-full min-h-28 gap-3 border border-white/10 p-3 text-[#d3d0ca] transition-colors hover:border-[#f06445]/50 hover:bg-white/3 focus-visible:outline-2 focus-visible:outline-[#f06445]" href={`/projects/${encodeURIComponent(project.slug || project.id)}`} onClick={() => setSelectedSkill(null)}>
          <span className="grid size-16 shrink-0 place-items-center overflow-hidden bg-white/5 text-[#9c9b98]">{project.coverImage?.url ? <Image src={project.coverImage.url} alt={project.coverImage.alt || `${project.name} project`} width={64} height={64} unoptimized loading="lazy" className="size-full object-cover" /> : <ImageIcon size={20} aria-hidden="true" />}</span>
          <span className="min-w-0 flex-1"><span className="flex items-start justify-between gap-2"><span className="wrap-break-word text-sm font-semibold text-[#f4f2ee]">{project.name}</span><ArrowUpRight size={15} aria-hidden="true" className="shrink-0 text-[#f06445] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>{project.summary && <span className="mt-1 line-clamp-2 text-xs leading-5 text-[#9c9b98]">{project.summary}</span>}<span className="mt-2 block text-[10px] font-semibold uppercase tracking-wide text-[#f28a73]">View project</span></span>
        </Link></li>)}</ul> : <p className="m-0 border border-dashed border-white/15 px-4 py-5 text-sm text-[#9c9b98]">No published projects are associated with this skill yet.</p>}</section>
      </article>}
    </dialog>
  </>;
}
