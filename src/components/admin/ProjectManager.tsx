'use client';

import { useEffect, useRef, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { apiRequest } from '@/lib/api/client';
import { CloudinaryUploadButton } from './CloudinaryUploadButton';

type Project = {
  [key: string]: unknown;
  id: string;
  name: string;
  published: boolean;
  technologies?: string[];
  libraries?: string[];
  stack?: { tools?: string[] };
  githubUrls?: string[];
  githubUrl?: string;
  coverImage?: { url: string; alt: string };
};

const urlField = (label: string) => z.string().trim().refine((value) => {
  if (!value) return true;
  try { new URL(value); return true; } catch { return false; }
}, `${label} must be a valid URL`);

const projectFormSchema = z.object({
  name: z.string().trim().min(1, 'Project title is required').max(160, 'Project title is too long'),
  summary: z.string().trim().min(1, 'Short description is required').max(500, 'Short description is too long'),
  description: z.string().trim().max(5000, 'Description is too long'),
  category: z.string().trim().max(80, 'Category is too long'),
  role: z.string().trim().max(120, 'Role is too long'),
  year: z.coerce.number().int().min(1900).max(2200),
  startedAt: z.string().regex(/^$|^\d{4}-\d{2}-\d{2}$/, 'Use a valid start date'),
  completedAt: z.string().regex(/^$|^\d{4}-\d{2}-\d{2}$/, 'Use a valid completion date'),
  technologies: z.string(),
  libraries: z.string(),
  tools: z.string(),
  githubUrls: z.string().refine((value) => value.split('\n').map((url) => url.trim()).filter(Boolean).every((url) => urlField('GitHub URL').safeParse(url).success), 'Each GitHub URL must be valid'),
  liveUrl: urlField('Live URL'),
  order: z.coerce.number().int().min(0, 'Display order cannot be negative'),
  featured: z.boolean(),
  published: z.boolean(),
  coverImage: z.object({ url: urlField('Thumbnail URL'), alt: z.string().trim().max(160, 'Alt text is too long') }).refine((image) => !image.url || image.alt.length > 0, { path: ['alt'], message: 'Alt text is required when a thumbnail is uploaded' }),
});

type ProjectFormInput = z.input<typeof projectFormSchema>;
type ProjectFormValues = z.output<typeof projectFormSchema>;
type StoredDraft = { draft?: Partial<ProjectFormValues>; editing?: string | null };

const blank: ProjectFormValues = {
  name: '', summary: '', description: '', category: '', role: '', year: new Date().getFullYear(),
  startedAt: '', completedAt: '', technologies: '', libraries: '', tools: '', githubUrls: '',
  liveUrl: '', order: 0, featured: false, published: false, coverImage: { url: '', alt: '' },
};
const projectDraftStorageKey = 'portfolio_project_draft';
const fieldClass = 'mt-2 w-full border border-white/10 bg-[#292929] p-3 text-sm text-white outline-none focus:border-[#f06445] aria-[invalid=true]:border-red-400';
const labelClass = 'text-[10px] font-bold uppercase tracking-wider text-[#9c9b98]';

function getStoredProjectDraft() {
  if (typeof window === 'undefined') return { draft: blank, editing: null as string | null };
  try {
    const stored = window.localStorage.getItem(projectDraftStorageKey);
    if (!stored) return { draft: blank, editing: null as string | null };
    const saved = JSON.parse(stored) as StoredDraft;
    return { draft: { ...blank, ...saved.draft }, editing: saved.editing ?? null };
  } catch {
    window.localStorage.removeItem(projectDraftStorageKey);
    return { draft: blank, editing: null as string | null };
  }
}

function listValue(value: unknown) { return Array.isArray(value) ? value.join(', ') : ''; }
function lineValue(value: unknown) { return Array.isArray(value) ? value.join('\n') : typeof value === 'string' ? value : ''; }
function errorText(error: unknown) { return error && typeof error === 'object' && 'message' in error && error.message ? String(error.message) : ''; }

export function ProjectManager() {
  const stored = getStoredProjectDraft();
  const [projects, setProjects] = useState<Project[]>([]);
  const [editing, setEditing] = useState<string | null>(stored.editing);
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const hydrated = useRef(false);
  const { register, handleSubmit, formState: { errors, isSubmitting }, setValue, reset, control } = useForm<ProjectFormInput, unknown, ProjectFormValues>({
    resolver: zodResolver(projectFormSchema), defaultValues: stored.draft, mode: 'onBlur', reValidateMode: 'onChange',
  });
  const watched = useWatch({ control });

  const load = () => apiRequest<Project[]>('/api/projects/admin/all').then(setProjects).catch((e) => setNotice(e.message));
  useEffect(() => { load(); hydrated.current = true; }, []);
  useEffect(() => {
    if (!hydrated.current) return;
    if (JSON.stringify(watched) === JSON.stringify(blank) && !editing) {
      window.localStorage.removeItem(projectDraftStorageKey);
      return;
    }
    window.localStorage.setItem(projectDraftStorageKey, JSON.stringify({ draft: watched, editing }));
  }, [watched, editing]);

  const save = async (values: ProjectFormValues) => {
    try {
      const githubUrls = values.githubUrls.split('\n').map((x) => x.trim()).filter(Boolean);
      const toList = (value: string) => value.split(',').map((x) => x.trim()).filter(Boolean);
      const payload = {
        ...values, technologies: toList(values.technologies), libraries: toList(values.libraries), githubUrls,
        githubUrl: githubUrls[0] ?? '', coverImage: values.coverImage.url ? values.coverImage : undefined,
        gallery: [], stack: { frontend: [], backend: [], database: [], infrastructure: [], tools: toList(values.tools) },
        features: [], highlights: [], challenges: [], outcomes: [], metrics: [], status: 'completed',
      };
      await apiRequest(editing ? `/api/projects/admin/${editing}` : '/api/projects/admin', { method: editing ? 'PATCH' : 'POST', body: JSON.stringify(payload) });
      window.localStorage.removeItem(projectDraftStorageKey); reset(blank); setEditing(null); setNotice('Project saved successfully.'); await load();
    } catch (e) { setNotice(e instanceof Error ? e.message : 'Unable to save project.'); }
  };

  const edit = (project: Project) => {
    setEditing(project.id);
    reset({ ...blank, name: project.name, summary: String(project.summary ?? ''), description: String(project.description ?? ''), category: String(project.category ?? ''), role: String(project.role ?? ''), year: Number(project.year ?? new Date().getFullYear()), startedAt: String(project.startedAt ?? ''), completedAt: String(project.completedAt ?? ''), technologies: listValue(project.technologies), libraries: listValue(project.libraries), tools: listValue(project.stack?.tools), githubUrls: lineValue(project.githubUrls?.length ? project.githubUrls : project.githubUrl), liveUrl: String(project.liveUrl ?? ''), order: Number(project.order ?? 0), featured: Boolean(project.featured), published: Boolean(project.published), coverImage: project.coverImage ?? { url: '', alt: '' } });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const remove = async (id: string) => { if (!confirm('Delete this project? This cannot be undone.')) return; await apiRequest(`/api/projects/admin/${id}`, { method: 'DELETE' }); setNotice('Project deleted.'); await load(); };
  const visible = projects.filter((project) => `${project.name} ${project.id}`.toLowerCase().includes(search.toLowerCase()));
  const error = (name: keyof ProjectFormValues) => errorText(errors[name]);

  return <div><div className="mb-8"><p className="mb-2 font-mono text-[10px] uppercase tracking-[.16em] text-[#f06445]">Content management</p><h1 className="text-4xl font-black tracking-[-.07em]">Projects<span className="text-[#f06445]">.</span></h1><p className="mt-2 text-sm text-[#9c9b98]">Published projects appear on the public portfolio immediately.</p></div><div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(340px,.65fr)]"><form onSubmit={handleSubmit(save)} noValidate className="grid gap-4 border border-white/10 bg-[#1e1e1e] p-6 sm:grid-cols-2">
    <label className={labelClass}>Project title<input {...register('name')} className={fieldClass} aria-invalid={Boolean(errors.name)} />{error('name') && <p role="alert" className="mt-1 normal-case tracking-normal text-red-300">{error('name')}</p>}</label>
    <label className={labelClass}>Short description<input {...register('summary')} className={fieldClass} aria-invalid={Boolean(errors.summary)} />{error('summary') && <p role="alert" className="mt-1 normal-case tracking-normal text-red-300">{error('summary')}</p>}</label>
    <label className={labelClass}>My role<input {...register('role')} className={fieldClass} aria-invalid={Boolean(errors.role)} />{error('role') && <p role="alert" className="mt-1 normal-case tracking-normal text-red-300">{error('role')}</p>}</label>
    <label className="sm:col-span-2"><span className={labelClass}>Description</span><textarea {...register('description')} className={`${fieldClass} min-h-32`} aria-invalid={Boolean(errors.description)} />{error('description') && <p role="alert" className="mt-1 text-xs text-red-300">{error('description')}</p>}</label>
    <label className={labelClass}>Thumbnail upload<div className="mt-2 flex gap-2"><input {...register('coverImage.url')} type="url" className={`${fieldClass} mt-0 min-w-0 flex-1`} placeholder="https://…" aria-invalid={Boolean(errors.coverImage?.url)} /><CloudinaryUploadButton onUploaded={(url) => setValue('coverImage.url', url, { shouldDirty: true, shouldValidate: true })} /></div>{errors.coverImage?.url?.message && <p role="alert" className="mt-1 text-xs text-red-300">{String(errors.coverImage.url.message)}</p>}<input {...register('coverImage.alt')} className={fieldClass} placeholder="Thumbnail alt text" aria-invalid={Boolean(errors.coverImage?.alt)} />{errors.coverImage?.alt?.message && <p role="alert" className="mt-1 text-xs text-red-300">{String(errors.coverImage.alt.message)}</p>}</label>
    <label className={labelClass}>Live URL<input {...register('liveUrl')} type="url" className={fieldClass} placeholder="https://…" aria-invalid={Boolean(errors.liveUrl)} />{error('liveUrl') && <p role="alert" className="mt-1 normal-case tracking-normal text-red-300">{error('liveUrl')}</p>}</label>
    <label className={labelClass}>Tech stack<input {...register('technologies')} className={fieldClass} placeholder="Next.js, NestJS" /></label><label className={labelClass}>Libraries<input {...register('libraries')} className={fieldClass} placeholder="React Hook Form, Mongoose" /></label><label className={labelClass}>Tools used<input {...register('tools')} className={fieldClass} placeholder="Git, Figma, Docker" /></label>
    <label className={labelClass}>Started<input {...register('startedAt')} type="date" className={fieldClass} aria-invalid={Boolean(errors.startedAt)} />{error('startedAt') && <p role="alert" className="mt-1 normal-case tracking-normal text-red-300">{error('startedAt')}</p>}</label><label className={labelClass}>Completed<input {...register('completedAt')} type="date" className={fieldClass} aria-invalid={Boolean(errors.completedAt)} />{error('completedAt') && <p role="alert" className="mt-1 normal-case tracking-normal text-red-300">{error('completedAt')}</p>}</label>
    <label className={`${labelClass} sm:col-span-2`}>GitHub URLs <span className="normal-case tracking-normal text-[#777773]">(one per line)</span><textarea {...register('githubUrls')} className={`${fieldClass} min-h-24`} placeholder="https://github.com/…" aria-invalid={Boolean(errors.githubUrls)} />{error('githubUrls') && <p role="alert" className="mt-1 normal-case tracking-normal text-red-300">{error('githubUrls')}</p>}</label>
    <label className={labelClass}>Display order<input {...register('order')} type="number" className={fieldClass} aria-invalid={Boolean(errors.order)} />{error('order') && <p role="alert" className="mt-1 normal-case tracking-normal text-red-300">{error('order')}</p>}</label><label className="text-xs text-[#c6c4c0]"><input {...register('featured')} type="checkbox" /> <span className="ml-2">Featured</span></label><label className="text-xs text-[#c6c4c0]"><input {...register('published')} type="checkbox" /> <span className="ml-2">Published</span></label>
    <div className="flex gap-3 sm:col-span-2"><button disabled={isSubmitting} className="bg-[#f06445] px-5 py-3 text-xs font-bold uppercase tracking-wider disabled:cursor-not-allowed disabled:opacity-60">{isSubmitting ? 'Saving…' : editing ? 'Save changes' : 'Create project'}</button>{editing && <button type="button" className="border border-white/15 px-5 py-3 text-xs" onClick={() => { setEditing(null); reset(blank); }}>Cancel</button>}</div><p className="text-xs text-[#f06445] sm:col-span-2">{notice}</p>
  </form><section className="border border-white/10 bg-[#1e1e1e] p-6"><input className={`${fieldClass} mt-0`} placeholder="Search projects…" value={search} onChange={(e) => setSearch(e.target.value)} /><ul className="mt-4 divide-y divide-white/10">{visible.map((project) => <li className="flex justify-between gap-3 py-4" key={project.id}><div><p className="text-sm font-semibold">{project.name}</p><p className="mt-1 text-xs text-[#9c9b98]">{project.published ? 'Published' : 'Draft'} · ID {project.id}</p></div><div className="flex gap-3 text-xs"><button className="text-[#f06445]" type="button" onClick={() => edit(project)}>Edit</button><button className="text-red-300" type="button" onClick={() => remove(project.id)}>Delete</button></div></li>)}</ul></section></div></div>;
}
