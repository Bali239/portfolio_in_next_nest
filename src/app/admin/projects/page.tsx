'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type ImageEntry = { url: string; alt: string; caption?: string };
type ProjectRecord = {
  id: string; name: string; slug: string; summary: string; description: string;
  category?: string; role?: string; client?: string; year?: number; duration?: string;
  status: string; coverImage?: ImageEntry; gallery: ImageEntry[]; technologies: string[];
  stack: Record<string, string[]>; libraries: string[]; features: string[];
  highlights: string[]; challenges: string[]; outcomes: string[];
  metrics: { label: string; value: string }[]; githubUrl?: string;
  repositoryUrl?: string; liveUrl?: string; caseStudyUrl?: string;
  featured: boolean; published: boolean; order: number;
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000';
const emptyProject = (): Omit<ProjectRecord, 'id'> => ({
  name: '', slug: '', summary: '', description: '', category: '', role: '', client: '',
  year: new Date().getFullYear(), duration: '', status: 'completed',
  coverImage: { url: '', alt: '', caption: '' }, gallery: [], technologies: [],
  stack: { frontend: [], backend: [], database: [], infrastructure: [], tools: [] },
  libraries: [], features: [], highlights: [], challenges: [], outcomes: [], metrics: [],
  githubUrl: '', repositoryUrl: '', liveUrl: '', caseStudyUrl: '', featured: false,
  published: false, order: 0,
});

const inputClass = 'mt-2 w-full border border-white/10 bg-[#20201f] px-3 py-3 text-sm text-[#f4f2ee] outline-none transition focus:border-[#f06445]';
const labelClass = 'block text-[10px] font-bold uppercase tracking-[.12em] text-[#9c9b98]';

export default function AdminProjectsPage() {
  const [token, setToken] = useState('');
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [draft, setDraft] = useState<Omit<ProjectRecord, 'id'>>(emptyProject());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [galleryText, setGalleryText] = useState('');
  const [notice, setNotice] = useState('Enter your admin API token to manage projects.');
  const [busy, setBusy] = useState(false);

  useEffect(() => { setToken(sessionStorage.getItem('portfolio-admin-token') ?? ''); }, []);

  async function request(path: string, init: RequestInit = {}) {
    const response = await fetch(`${apiUrl}/api/projects${path}`, {
      ...init,
      headers: { 'Content-Type': 'application/json', 'x-admin-token': token, ...init.headers },
    });
    if (!response.ok) {
      const message = await response.json().catch(() => null);
      throw new Error(message?.message ?? `Request failed (${response.status})`);
    }
    return response.status === 204 ? null : response.json();
  }

  async function loadProjects() {
    setBusy(true);
    try {
      const result = await request('/admin/all') as ProjectRecord[];
      setProjects(result);
      sessionStorage.setItem('portfolio-admin-token', token);
      setNotice(`${result.length} project${result.length === 1 ? '' : 's'} loaded.`);
    } catch (error) { setNotice(error instanceof Error ? error.message : 'Could not load projects.'); }
    finally { setBusy(false); }
  }

  function startEdit(project: ProjectRecord) {
    const { id, ...rest } = project;
    setDraft({ ...emptyProject(), ...rest, coverImage: rest.coverImage ?? { url: '', alt: '', caption: '' } });
    setGalleryText((rest.gallery ?? []).map((image) => `${image.url} | ${image.alt} | ${image.caption ?? ''}`).join('\n'));
    setEditingId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function saveProject(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    try {
      const gallery = galleryText.split('\n').map((line) => line.trim()).filter(Boolean).map((line) => {
        const [url, alt, caption] = line.split('|').map((part) => part.trim());
        return { url, alt: alt || 'Project screenshot', ...(caption ? { caption } : {}) };
      });
      const payload = {
        ...draft,
        category: draft.category || undefined,
        role: draft.role || undefined,
        client: draft.client || undefined,
        duration: draft.duration || undefined,
        githubUrl: draft.githubUrl || undefined,
        repositoryUrl: draft.repositoryUrl || undefined,
        liveUrl: draft.liveUrl || undefined,
        caseStudyUrl: draft.caseStudyUrl || undefined,
        coverImage: draft.coverImage?.url ? draft.coverImage : undefined,
        gallery,
      };
      const project = await request(editingId ? `/admin/${editingId}` : '/admin', {
        method: editingId ? 'PATCH' : 'POST', body: JSON.stringify(payload),
      }) as ProjectRecord;
      setNotice(`${project.name} ${editingId ? 'updated' : 'created'} successfully.`);
      setDraft(emptyProject()); setGalleryText(''); setEditingId(null);
      await loadProjects();
    } catch (error) { setNotice(error instanceof Error ? error.message : 'Could not save project.'); }
    finally { setBusy(false); }
  }

  async function deleteProject(project: ProjectRecord) {
    if (!window.confirm(`Delete “${project.name}”? This cannot be undone.`)) return;
    setBusy(true);
    try {
      await request(`/admin/${project.id}`, { method: 'DELETE' });
      if (editingId === project.id) { setEditingId(null); setDraft(emptyProject()); }
      setNotice(`${project.name} deleted.`);
      await loadProjects();
    } catch (error) { setNotice(error instanceof Error ? error.message : 'Could not delete project.'); }
    finally { setBusy(false); }
  }

  function update<K extends keyof typeof draft>(key: K, value: (typeof draft)[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  return (
    <main className="mx-auto min-h-screen w-[min(1440px,calc(100%-72px))] py-10 max-[700px]:w-[calc(100%-32px)]">
      <header className="mb-10 flex items-center justify-between border-b border-white/10 pb-6">
        <div><p className="mb-2 font-mono text-[10px] uppercase tracking-[.16em] text-[#f06445]">Portfolio workspace</p><h1 className="m-0 text-4xl font-extrabold tracking-[-.06em]">Project manager</h1></div>
        <Link className="border border-white/15 px-4 py-3 text-xs text-[#c6c4c0] hover:border-[#f06445]" href="/projects">View portfolio ↗</Link>
      </header>

      <div className="mb-7 flex flex-wrap items-end gap-3 border border-white/10 bg-[#252525] p-5">
        <label className="min-w-65 flex-1"><span className={labelClass}>Admin API token</span><input className={inputClass} type="password" autoComplete="current-password" value={token} onChange={(event) => setToken(event.target.value)} placeholder="Configured as ADMIN_API_TOKEN on the API" /></label>
        <button className="min-h-11 bg-[#f06445] px-5 text-xs font-bold uppercase tracking-wider text-white disabled:opacity-50" disabled={!token || busy} onClick={loadProjects}>{busy ? 'Working…' : 'Load projects'}</button>
        <p className="basis-full m-0 text-xs text-[#9c9b98]" role="status">{notice}</p>
      </div>

      <div className="grid grid-cols-[minmax(0,1.1fr)_minmax(300px,.9fr)] items-start gap-8 max-[900px]:grid-cols-1">
        <form className="space-y-6 border border-white/10 bg-[#252525] p-6 max-[500px]:p-4" onSubmit={saveProject}>
          <div className="flex items-center justify-between"><h2 className="m-0 text-xl font-bold">{editingId ? 'Edit project' : 'Add a project'}</h2>{editingId && <button className="text-xs text-[#f06445]" type="button" onClick={() => { setEditingId(null); setDraft(emptyProject()); setGalleryText(''); }}>Cancel edit</button>}</div>

          <section className="grid grid-cols-2 gap-4 max-[550px]:grid-cols-1">
            <label className={labelClass}>Project name<input className={inputClass} required maxLength={160} value={draft.name} onChange={(event) => update('name', event.target.value)} /></label>
            <label className={labelClass}>URL slug<input className={inputClass} required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" value={draft.slug} onChange={(event) => update('slug', event.target.value)} placeholder="my-project" /></label>
            <label className={`${labelClass} col-span-2 max-[550px]:col-span-1`}>Short summary<input className={inputClass} required maxLength={500} value={draft.summary} onChange={(event) => update('summary', event.target.value)} /></label>
            <label className={`${labelClass} col-span-2 max-[550px]:col-span-1`}>Description<textarea className={`${inputClass} min-h-28 resize-y`} maxLength={5000} value={draft.description} onChange={(event) => update('description', event.target.value)} /></label>
            <label className={labelClass}>Category<input className={inputClass} value={draft.category ?? ''} onChange={(event) => update('category', event.target.value)} /></label>
            <label className={labelClass}>Role<input className={inputClass} value={draft.role ?? ''} onChange={(event) => update('role', event.target.value)} /></label>
            <label className={labelClass}>Client<input className={inputClass} value={draft.client ?? ''} onChange={(event) => update('client', event.target.value)} /></label>
            <label className={labelClass}>Year<input className={inputClass} type="number" min="1900" max="2200" value={draft.year ?? ''} onChange={(event) => update('year', event.target.value ? Number(event.target.value) : undefined)} /></label>
          </section>

          <section className="border-t border-white/10 pt-5">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[.14em] text-[#f06445]">Cover image · desktop preview</p>
            <div className="grid grid-cols-2 gap-4 max-[550px]:grid-cols-1">
              <label className={`${labelClass} col-span-2 max-[550px]:col-span-1`}>Image URL<input className={inputClass} type="url" placeholder="https://… or /images/project.png" value={draft.coverImage?.url ?? ''} onChange={(event) => update('coverImage', { ...(draft.coverImage ?? { alt: '' }), url: event.target.value })} /></label>
              <label className={`${labelClass} col-span-2 max-[550px]:col-span-1`}>Accessible image description<input className={inputClass} maxLength={160} placeholder="A desktop screenshot of the project dashboard" value={draft.coverImage?.alt ?? ''} onChange={(event) => update('coverImage', { ...(draft.coverImage ?? { url: '' }), alt: event.target.value })} /></label>
            </div>
            <div className="mt-4 aspect-video overflow-hidden border border-white/10 bg-[#1d1d1d]">
              {draft.coverImage?.url ? <img className="h-full w-full object-cover object-top" src={draft.coverImage.url} alt={draft.coverImage.alt || 'Project preview'} /> : <div className="grid h-full place-items-center font-mono text-[10px] uppercase tracking-widest text-[#696967]">16:9 desktop image preview</div>}
            </div>
            <label className={`${labelClass} mt-5`}>Gallery images <span className="font-normal normal-case tracking-normal">(one per line: URL | alt text | caption)</span><textarea className={`${inputClass} min-h-24 resize-y font-mono text-xs`} value={galleryText} onChange={(event) => setGalleryText(event.target.value)} placeholder="https://… | Product dashboard | Overview screen" /></label>
          </section>

          <section className="grid grid-cols-2 gap-4 border-t border-white/10 pt-5 max-[550px]:grid-cols-1">
            <label className={`${labelClass} col-span-2 max-[550px]:col-span-1`}>Technologies <span className="font-normal normal-case tracking-normal">(comma separated)</span><input className={inputClass} value={draft.technologies.join(', ')} onChange={(event) => update('technologies', event.target.value.split(',').map((item) => item.trim()).filter(Boolean))} /></label>
            <label className={labelClass}>Live project URL<input className={inputClass} type="url" value={draft.liveUrl ?? ''} onChange={(event) => update('liveUrl', event.target.value)} /></label>
            <label className={labelClass}>Repository URL<input className={inputClass} type="url" value={draft.repositoryUrl ?? ''} onChange={(event) => update('repositoryUrl', event.target.value)} /></label>
            <label className={labelClass}>Sort order<input className={inputClass} type="number" value={draft.order} onChange={(event) => update('order', Number(event.target.value))} /></label>
            <label className={labelClass}>Status<input className={inputClass} value={draft.status} onChange={(event) => update('status', event.target.value)} /></label>
          </section>

          <div className="flex flex-wrap gap-5 border-t border-white/10 pt-5 text-sm text-[#c6c4c0]">
            <label className="flex items-center gap-2"><input type="checkbox" checked={draft.featured} onChange={(event) => update('featured', event.target.checked)} /> Featured</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={draft.published} onChange={(event) => update('published', event.target.checked)} /> Published</label>
          </div>
          <button className="w-full bg-[#f06445] px-5 py-4 text-xs font-bold uppercase tracking-wider text-white disabled:opacity-50" disabled={!token || busy}>{editingId ? 'Save project changes' : 'Create project'}</button>
        </form>

        <section className="border border-white/10 bg-[#252525] p-6 max-[500px]:p-4">
          <div className="mb-5 flex items-end justify-between"><div><p className="mb-1 font-mono text-[9px] uppercase tracking-[.14em] text-[#f06445]">Database</p><h2 className="m-0 text-xl font-bold">All projects</h2></div><span className="font-mono text-xs text-[#9c9b98]">{projects.length.toString().padStart(2, '0')}</span></div>
          {projects.length ? <ul className="m-0 list-none divide-y divide-white/10 p-0">{projects.map((project) => <li className="flex gap-4 py-4" key={project.id}>
            <div className="h-20 w-28 shrink-0 overflow-hidden bg-[#1d1d1d]">{project.coverImage?.url ? <img className="h-full w-full object-cover object-top" src={project.coverImage.url} alt="" /> : <div className="grid h-full place-items-center text-[9px] text-[#696967]">No image</div>}</div>
            <div className="min-w-0 flex-1"><h3 className="m-0 truncate text-sm font-bold">{project.name}</h3><p className="mb-3 mt-1 truncate font-mono text-[10px] text-[#9c9b98]">/{project.slug} · {project.published ? 'Published' : 'Draft'}</p><div className="flex gap-4 text-xs"><button className="text-[#f06445]" onClick={() => startEdit(project)}>Edit</button><button className="text-[#9c9b98] hover:text-red-300" disabled={busy} onClick={() => deleteProject(project)}>Delete</button></div></div>
          </li>)}</ul> : <p className="border-t border-white/10 py-5 text-sm leading-6 text-[#9c9b98]">Load your projects with the admin token. New projects appear here after creation.</p>}
        </section>
      </div>
      <p className="mt-8 text-center font-mono text-[9px] uppercase tracking-[.12em] text-[#696967]">Temporary portfolio setup page · remove after project entry is complete</p>
    </main>
  );
}
