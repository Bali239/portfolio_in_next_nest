'use client';

import { useEffect, useState } from 'react';
import { apiRequest } from '@/lib/api/client';
import { CloudinaryUploadButton } from './CloudinaryUploadButton';

type Project = {
  [key: string]: unknown;
  id: string;
  name: string;
  slug: string;
  summary: string;
  description: string;
  role?: string;
  technologies?: string[] | string;
  libraries?: string[] | string;
  tools?: string;
  githubUrl?: string;
  githubUrls?: string[] | string;
  liveUrl?: string;
  startedAt?: string;
  completedAt?: string;
  stack?: { tools?: string[] };
  coverImage: { url: string; alt: string };
  gallery?: unknown[];
  features?: unknown[];
  highlights?: unknown[];
  challenges?: unknown[];
  outcomes?: unknown[];
  metrics?: unknown[];
  status?: string;
  order?: number;
  featured?: boolean;
  published?: boolean;
};

const blank = {
  id: '',
  name: '', slug: '', summary: '', description: '', category: '', role: '',
  year: new Date().getFullYear(), startedAt: '', completedAt: '', technologies: '',
  libraries: '', tools: '', githubUrls: '', githubUrl: '', liveUrl: '', order: 0,
  featured: false, published: false, coverImage: { url: '', alt: '' }, gallery: [],
  features: [], challenges: [], outcomes: [],
};

const fieldClass = 'mt-2 w-full border border-white/10 bg-[#292929] p-3 text-sm text-white outline-none focus:border-[#f06445]';
const labelClass = 'text-[10px] font-bold uppercase tracking-wider text-[#9c9b98]';
const projectDraftStorageKey = 'portfolio_project_draft';

function commaSeparated(value: unknown) { return Array.isArray(value) ? value.join(', ') : String(value ?? ''); }
function lineSeparated(value: unknown) { return Array.isArray(value) ? value.join('\n') : String(value ?? ''); }
function getStoredProjectDraft() {
  if (typeof window === 'undefined') return { draft: { ...blank } as Project, editing: null as string | null };
  try {
    const stored = window.localStorage.getItem(projectDraftStorageKey);
    if (!stored) return { draft: { ...blank } as Project, editing: null as string | null };
    const saved = JSON.parse(stored) as { draft?: Project; editing?: string | null };
    return { draft: { ...blank, ...saved.draft }, editing: saved.editing ?? null };
  } catch {
    window.localStorage.removeItem(projectDraftStorageKey);
    return { draft: { ...blank } as Project, editing: null as string | null };
  }
}

export function ProjectManager() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [draft, setDraft] = useState<Project>(() => getStoredProjectDraft().draft);
  const [editing, setEditing] = useState<string | null>(() => getStoredProjectDraft().editing);
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const load = () => apiRequest<Project[]>('/api/projects/admin/all').then(setProjects).catch((e) => setNotice(e.message));
  useEffect(() => { load(); }, []);
  useEffect(() => {
    if (JSON.stringify(draft) === JSON.stringify(blank) && !editing) {
      window.localStorage.removeItem(projectDraftStorageKey);
      return;
    }
    window.localStorage.setItem(projectDraftStorageKey, JSON.stringify({ draft, editing }));
  }, [draft, editing]);

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      const githubUrls = lineSeparated(draft.githubUrls).split('\n').map((x) => x.trim()).filter(Boolean);
      const technologies = commaSeparated(draft.technologies).split(',').map((x) => x.trim()).filter(Boolean);
      const libraries = commaSeparated(draft.libraries).split(',').map((x) => x.trim()).filter(Boolean);
      const tools = commaSeparated(draft.tools).split(',').map((x) => x.trim()).filter(Boolean);
      const payload = { ...draft, technologies, libraries, githubUrls, githubUrl: githubUrls[0] ?? '',
        coverImage: draft.coverImage.url ? draft.coverImage : undefined, gallery: draft.gallery ?? [],
        stack: { ...(draft.stack ?? {}), tools }, features: draft.features ?? [], highlights: draft.highlights ?? [],
        challenges: draft.challenges ?? [], outcomes: draft.outcomes ?? [], metrics: draft.metrics ?? [], status: draft.status ?? 'completed' };
      await apiRequest(editing ? `/api/projects/admin/${editing}` : '/api/projects/admin', { method: editing ? 'PATCH' : 'POST', body: JSON.stringify(payload) });
      window.localStorage.removeItem(projectDraftStorageKey);
      setNotice('Project saved successfully.'); setDraft({ ...blank }); setEditing(null); await load();
    } catch (e) { setNotice(e instanceof Error ? e.message : 'Unable to save project.'); }
  };

  const edit = (project: Project) => { if (!project.id) return; setEditing(project.id); setDraft({ ...project, technologies: commaSeparated(project.technologies), libraries: commaSeparated(project.libraries), tools: commaSeparated(project.stack?.tools), githubUrls: lineSeparated(project.githubUrls?.length ? project.githubUrls : project.githubUrl), coverImage: project.coverImage ?? { url: '', alt: '' } }); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const remove = async (id: string) => { if (!confirm('Delete this project? This cannot be undone.')) return; await apiRequest(`/api/projects/admin/${id}`, { method: 'DELETE' }); setNotice('Project deleted.'); await load(); };
  const visible = projects.filter((project) => `${project.name} ${project.slug}`.toLowerCase().includes(search.toLowerCase()));
  const update = (key: string, value: unknown) => setDraft({ ...draft, [key]: value });

  return <div><div className="mb-8"><p className="mb-2 font-mono text-[10px] uppercase tracking-[.16em] text-[#f06445]">Content management</p><h1 className="text-4xl font-black tracking-[-.07em]">Projects<span className="text-[#f06445]">.</span></h1><p className="mt-2 text-sm text-[#9c9b98]">Published projects appear on the public portfolio immediately.</p></div><div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(340px,.65fr)]"><form onSubmit={save} className="grid gap-4 border border-white/10 bg-[#1e1e1e] p-6 sm:grid-cols-2">
    <label className={labelClass}>Project title<input required className={fieldClass} value={draft.name} onChange={(e) => update('name', e.target.value)} /></label>
    <label className={labelClass}>Slug<input required className={fieldClass} value={draft.slug} onChange={(e) => update('slug', e.target.value)} /></label>
    <label className={labelClass}>Short description<input required className={fieldClass} value={draft.summary} onChange={(e) => update('summary', e.target.value)} /></label>
    <label className={labelClass}>My role<input className={fieldClass} value={draft.role} onChange={(e) => update('role', e.target.value)} /></label>
    <label className="sm:col-span-2"><span className={labelClass}>Description</span><textarea className={`${fieldClass} min-h-32`} value={draft.description} onChange={(e) => update('description', e.target.value)} /></label>
    <label className={labelClass}>Thumbnail upload<div className="mt-2 flex gap-2"><input type="url" className={`${fieldClass} mt-0 min-w-0 flex-1`} value={draft.coverImage.url} onChange={(e) => update('coverImage', { ...draft.coverImage, url: e.target.value })} /><CloudinaryUploadButton onUploaded={(url) => update('coverImage', { ...draft.coverImage, url })} /></div></label>
    <label className={labelClass}>Live URL<input type="url" className={fieldClass} value={draft.liveUrl} onChange={(e) => update('liveUrl', e.target.value)} /></label>
    <label className={labelClass}>Tech stack<input className={fieldClass} placeholder="Next.js, NestJS" value={draft.technologies} onChange={(e) => update('technologies', e.target.value)} /></label>
    <label className={labelClass}>Libraries<input className={fieldClass} placeholder="React Hook Form, Mongoose" value={draft.libraries} onChange={(e) => update('libraries', e.target.value)} /></label>
    <label className={labelClass}>Tools used<input className={fieldClass} placeholder="Git, Figma, Docker" value={draft.tools} onChange={(e) => update('tools', e.target.value)} /></label>
    <label className={labelClass}>Started<input type="date" className={fieldClass} value={draft.startedAt ?? ''} onChange={(e) => update('startedAt', e.target.value)} /></label>
    <label className={labelClass}>Completed<input type="date" className={fieldClass} value={draft.completedAt ?? ''} onChange={(e) => update('completedAt', e.target.value)} /></label>
    <label className={`${labelClass} sm:col-span-2`}>GitHub URLs <span className="normal-case tracking-normal text-[#777773]">(one per line)</span><textarea className={`${fieldClass} min-h-24`} placeholder="https://github.com/…" value={draft.githubUrls} onChange={(e) => update('githubUrls', e.target.value)} /></label>
    <label className={labelClass}>Display order<input type="number" className={fieldClass} value={draft.order} onChange={(e) => update('order', Number(e.target.value))} /></label>
    <label className="text-xs text-[#c6c4c0]"><input type="checkbox" checked={Boolean(draft.featured)} onChange={(e) => update('featured', e.target.checked)} /> <span className="ml-2">Featured</span></label><label className="text-xs text-[#c6c4c0]"><input type="checkbox" checked={Boolean(draft.published)} onChange={(e) => update('published', e.target.checked)} /> <span className="ml-2">Published</span></label>
    <div className="flex gap-3 sm:col-span-2"><button className="bg-[#f06445] px-5 py-3 text-xs font-bold uppercase tracking-wider">{editing ? 'Save changes' : 'Create project'}</button>{editing && <button type="button" className="border border-white/15 px-5 py-3 text-xs" onClick={() => { setEditing(null); setDraft({ ...blank }); }}>Cancel</button>}</div><p className="text-xs text-[#f06445] sm:col-span-2">{notice}</p>
  </form><section className="border border-white/10 bg-[#1e1e1e] p-6"><input className={`${fieldClass} mt-0`} placeholder="Search projects…" value={search} onChange={(e) => setSearch(e.target.value)} /><ul className="mt-4 divide-y divide-white/10">{visible.map((project) => <li className="flex justify-between gap-3 py-4" key={project.id}><div><p className="text-sm font-semibold">{project.name}</p><p className="mt-1 text-xs text-[#9c9b98]">{project.published ? 'Published' : 'Draft'} · /{project.slug}</p></div><div className="flex gap-3 text-xs"><button className="text-[#f06445]" type="button" onClick={() => edit(project)}>Edit</button><button className="text-red-300" type="button" onClick={() => remove(project.id)}>Delete</button></div></li>)}</ul></section></div></div>;
}
