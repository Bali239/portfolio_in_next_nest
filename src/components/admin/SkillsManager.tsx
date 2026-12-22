'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Image from 'next/image';
import { apiRequest } from '@/lib/api/client';
import { AdminButton, AdminSkeleton, ConfirmDialog, FieldError, ValidationSummary, useAdminToast, useUnsavedChanges, type ValidationIssue } from './Feedback';
import { CloudinaryUploadButton } from './CloudinaryUploadButton';
import type { SkillContent, SkillProjectSummary } from '@/lib/api/portfolio-content';

const fieldNames = ['name', 'category', 'description', 'logo', 'expertise', 'startedAt', 'concepts', 'projects', 'featured', 'isPublished', 'displayOrder'] as const;

type ProjectOption = { id: string; name: string; slug?: string; publicationStatus?: string; coverImage?: { url: string; alt?: string } };
type SkillRecord = Omit<SkillContent, 'projects'> & {
  isPublished?: boolean;
  projects: string[];
  sourceProjectId?: string;
  sourceProjectIds?: string[];
  excludedProjectIds?: string[];
  relatedProjects?: SkillProjectSummary[];
  legacyProficiency?: unknown;
};
type SkillListResponse = { items: SkillRecord[]; page: number; limit: number; total: number; pages: number };
type SkillDraft = {
  name: string;
  category: string;
  description: string;
  logo: string;
  expertise: string;
  startedAt: string;
  concepts: string[];
  projects: string[];
  featured: boolean;
  isPublished: boolean;
  displayOrder: string;
};

const emptyDraft = (): SkillDraft => ({ name: '', category: '', description: '', logo: '', expertise: '', startedAt: '', concepts: [], projects: [], featured: false, isPublished: false, displayOrder: '0' });
const linkedProjectIds = (skill: SkillRecord) => [...new Set([...(skill.projects ?? []), ...(skill.sourceProjectIds ?? []), ...(skill.sourceProjectId ? [skill.sourceProjectId] : [])])].filter((id) => !skill.excludedProjectIds?.includes(id));
const inputClass = 'mt-2 min-h-11 w-full border border-white/10 bg-[#292929] px-3 py-2 text-sm text-white outline-none focus-visible:outline-2 focus-visible:outline-[#f06445] aria-invalid:border-red-400';

function SkillMark({ name, logo }: { name: string; logo?: string | null }) {
  const [failed, setFailed] = useState(false);
  return <span className="grid size-11 shrink-0 place-items-center overflow-hidden border border-white/10 bg-white/4 text-[#f06445]">
    {logo && !failed ? <Image src={logo} alt="" width={44} height={44} unoptimized loading="lazy" decoding="async" onError={() => setFailed(true)} className="size-full object-contain p-2" /> : <span aria-hidden="true" className="font-mono text-lg font-bold">{name.trim().charAt(0).toUpperCase() || '?'}</span>}
  </span>;
}

export function SkillsManager() {
  const notify = useAdminToast();
  const formRef = useRef<HTMLFormElement>(null);
  const previewDialogRef = useRef<HTMLDialogElement>(null);
  const [items, setItems] = useState<SkillRecord[]>([]);
  const [projects, setProjects] = useState<ProjectOption[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [draft, setDraft] = useState<SkillDraft>(emptyDraft);
  const [conceptInput, setConceptInput] = useState('');
  const [projectSearch, setProjectSearch] = useState('');
  const [viewingSkill, setViewingSkill] = useState<SkillRecord | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('displayOrder');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [lookupError, setLookupError] = useState('');
  const [busy, setBusy] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [validation, setValidation] = useState<Record<string, string>>({});
  const [dirty, setDirty] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [lookupKey, setLookupKey] = useState(0);
  useUnsavedChanges(dirty);

  useEffect(() => {
    const dialog = previewDialogRef.current;
    if (!dialog) return;
    if (viewingSkill && !dialog.open) dialog.showModal();
    if (!viewingSkill && dialog.open) dialog.close();
  }, [viewingSkill]);

  useEffect(() => {
    const controller = new AbortController();
    void Promise.all([
      apiRequest<ProjectOption[]>('/api/projects/admin/all', { signal: controller.signal }),
      apiRequest<string[]>('/api/admin/skills/categories', { signal: controller.signal }),
    ]).then(([projectItems, categoryItems]) => {
      setProjects(projectItems);
      setCategories(categoryItems);
      setLookupError('');
    }).catch((error: unknown) => {
      if (!controller.signal.aborted) setLookupError(error instanceof Error ? error.message : 'Project and category options could not be loaded.');
    });
    return () => controller.abort();
  }, [lookupKey]);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setLoadError('');
      const query = new URLSearchParams({ page: String(page), limit: '20', sortBy, sortOrder });
      if (search.trim()) query.set('search', search.trim());
      if (categoryFilter !== 'all') query.set('category', categoryFilter);
      if (statusFilter !== 'all') query.set('status', statusFilter === 'published' ? 'active' : 'inactive');
      try {
        const result = await apiRequest<SkillListResponse>(`/api/admin/content/skills?${query}`, { signal: controller.signal });
        setItems(result.items);
        setPages(Math.max(1, result.pages));
        setTotal(result.total);
      } catch (error) {
        if (!controller.signal.aborted) setLoadError(error instanceof Error ? error.message : 'Unable to load skills. Try again.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, search ? 250 : 0);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [page, search, categoryFilter, statusFilter, sortBy, sortOrder, reloadKey]);

  const updateDraft = <K extends keyof SkillDraft>(key: K, value: SkillDraft[K]) => {
    setDraft((current) => ({ ...current, [key]: value }));
    setDirty(true);
    setValidation((current) => { if (!current[key]) return current; const next = { ...current }; delete next[key]; return next; });
  };

  const resetDraft = (force = false) => {
    if (dirty && !force && !window.confirm('Discard your unsaved skill changes?')) return;
    setDraft(emptyDraft());
    setEditing(null);
    setConceptInput('');
    setProjectSearch('');
    setValidation({});
    setDirty(false);
  };

  const startEditing = (skill: SkillRecord) => {
    if (dirty && !window.confirm('Discard your unsaved changes and edit this skill instead?')) return;
    setEditing(skill.id);
    setDraft({
      name: skill.name ?? '',
      category: skill.category ?? '',
      description: skill.description ?? '',
      logo: skill.logo ?? '',
      expertise: typeof skill.expertise === 'number' ? String(skill.expertise) : '',
      startedAt: skill.startedAt?.slice(0, 10) ?? '',
      concepts: skill.concepts ?? [],
      projects: linkedProjectIds(skill),
      featured: skill.featured === true,
      isPublished: skill.isPublished === true,
      displayOrder: String(skill.displayOrder ?? 0),
    });
    setConceptInput('');
    setProjectSearch('');
    setValidation({});
    setDirty(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    formRef.current?.querySelector<HTMLElement>('input, textarea, select')?.focus({ preventScroll: true });
  };

  const addConcept = () => {
    const concept = conceptInput.trim();
    if (!concept || draft.concepts.includes(concept)) return;
    updateDraft('concepts', [...draft.concepts, concept]);
    setConceptInput('');
  };

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!draft.name.trim()) errors.name = 'Skill name is required.';
    if (!draft.category.trim()) errors.category = 'Category is required.';
    if (draft.expertise !== '' && (!/^\d+(?:\.\d+)?$/.test(draft.expertise) || Number(draft.expertise) < 0 || Number(draft.expertise) > 100)) errors.expertise = 'Enter a number from 0 to 100, or leave it unset.';
    if (draft.startedAt && (!/^\d{4}-\d{2}-\d{2}$/.test(draft.startedAt) || Number.isNaN(new Date(`${draft.startedAt}T00:00:00.000Z`).getTime()))) errors.startedAt = 'Enter a valid start date.';
    if (draft.logo.trim()) {
      try {
        const url = new URL(draft.logo.trim());
        if (!['http:', 'https:'].includes(url.protocol)) errors.logo = 'Use an HTTP or HTTPS image URL.';
      } catch { errors.logo = 'Enter a valid logo URL or upload an image.'; }
    }
    if (!/^\d+$/.test(draft.displayOrder) || Number(draft.displayOrder) > 100000) errors.displayOrder = 'Enter a whole number between 0 and 100000.';
    setValidation(errors);
    const firstInvalid = fieldNames.find((field) => errors[field]);
    if (firstInvalid) {
      const control = formRef.current?.querySelector<HTMLElement>(`#skill-${firstInvalid}`);
      control?.focus();
      control?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return Object.keys(errors).length === 0;
  };

  const payloadFromDraft = () => ({
    name: draft.name.trim(),
    category: draft.category.trim(),
    description: draft.description.trim(),
    logo: draft.logo.trim() || null,
    expertise: draft.expertise === '' ? null : Number(draft.expertise),
    startedAt: draft.startedAt || null,
    concepts: draft.concepts.map((item) => item.trim()).filter(Boolean),
    projects: draft.projects,
    featured: draft.featured,
    displayOrder: Number(draft.displayOrder),
    isPublished: draft.isPublished,
  });

  const payloadFromSkill = (skill: SkillRecord, changes: Partial<Pick<SkillRecord, 'featured' | 'isPublished'>>) => ({
    name: skill.name,
    ...(skill.slug ? { slug: skill.slug } : {}),
    category: skill.category,
    description: skill.description ?? '',
    logo: skill.logo ?? null,
    expertise: skill.expertise ?? null,
    startedAt: skill.startedAt ?? null,
    concepts: skill.concepts ?? [],
    projects: skill.projects ?? [],
    featured: changes.featured ?? skill.featured ?? false,
    displayOrder: skill.displayOrder ?? 0,
    isPublished: changes.isPublished ?? skill.isPublished ?? false,
  });

  const refreshList = () => setReloadKey((current) => current + 1);

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy || !validate()) return;
    setBusy(true);
    try {
      await apiRequest(editing ? `/api/admin/content/skills/${editing}` : '/api/admin/content/skills', {
        method: editing ? 'PATCH' : 'POST',
        body: JSON.stringify(payloadFromDraft()),
      });
      notify(editing ? 'Skill updated.' : 'Skill created.');
      resetDraft(true);
      setPage(1);
      setLookupKey((current) => current + 1);
      refreshList();
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Unable to save this skill. Your changes are still here.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const toggleSkill = async (skill: SkillRecord, change: Partial<Pick<SkillRecord, 'featured' | 'isPublished'>>) => {
    if (busyId) return;
    if (skill.sourceProjectIds?.length || skill.sourceProjectId) {
      notify('Review inferred project links in the edit form before using quick actions.', 'error');
      return;
    }
    if (!skill.name?.trim() || !skill.category?.trim()) {
      notify('Complete the skill name and category before using quick actions.', 'error');
      return;
    }
    setBusyId(skill.id);
    try {
      await apiRequest(`/api/admin/content/skills/${skill.id}`, { method: 'PATCH', body: JSON.stringify(payloadFromSkill(skill, change)) });
      notify(change.isPublished !== undefined ? change.isPublished ? 'Skill published.' : 'Skill unpublished.' : change.featured ? 'Skill featured.' : 'Featured status removed.');
      refreshList();
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Unable to update this skill.', 'error');
    } finally {
      setBusyId(null);
    }
  };

  const removeSkill = async () => {
    if (!deleteId || deleting) return;
    setDeleting(true);
    try {
      await apiRequest(`/api/admin/content/skills/${deleteId}`, { method: 'DELETE' });
      notify('Skill deleted.');
      if (editing === deleteId) resetDraft(true);
      setDeleteId(null);
      refreshList();
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Unable to delete this skill.', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const validationIssues: ValidationIssue[] = Object.entries(validation).map(([field, message]) => ({ id: `skill-${field}`, label: field.replace(/[A-Z]/g, (letter) => ` ${letter}`).replace(/^./, (letter) => letter.toUpperCase()), message }));
  const editingSkill = items.find((skill) => skill.id === editing);
  const inferredProjectIds = new Set([...(editingSkill?.sourceProjectIds ?? []), ...(editingSkill?.sourceProjectId ? [editingSkill.sourceProjectId] : [])].filter((id) => !editingSkill?.projects?.includes(id)));
  const selectedProjectOptions = projects.filter((project) => draft.projects.includes(project.id));
  const filteredProjectOptions = projects.filter((project) => project.name.toLowerCase().includes(projectSearch.trim().toLowerCase()));
  const expertisePreview = draft.expertise === '' ? null : Math.min(100, Math.max(0, Number(draft.expertise) || 0));
  return <div>
    <header className="mb-8">
      <p className="mb-2 font-mono text-[10px] uppercase tracking-[.16em] text-[#f06445]">Portfolio content</p>
      <h1 className="text-3xl font-black sm:text-4xl">Skills<span className="text-[#f06445]">.</span></h1>
      <p className="mt-2 text-sm text-[#9c9b98]">Manage expertise, project evidence, and public visibility.</p>
    </header>

    {lookupError && <div role="alert" className="mb-5 border border-red-400/30 bg-red-400/5 p-3 text-sm text-red-200"><p>{lookupError}</p><AdminButton type="button" variant="secondary" onClick={() => setLookupKey((current) => current + 1)}>Retry options</AdminButton></div>}
    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(380px,.82fr)]">
      <form ref={formRef} onSubmit={save} noValidate className="grid min-w-0 gap-4 border border-white/10 bg-[#1e1e1e] p-5 sm:grid-cols-2 sm:p-6">
        <div className="sm:col-span-2"><ValidationSummary issues={validationIssues} onNavigate={(issue) => formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(issue.id)}`)?.focus()} /></div>
        <div className="min-w-0"><label className="text-[10px] font-bold uppercase tracking-wider text-[#c5c2bc]" htmlFor="skill-name">Skill name <span className="text-red-300">*</span></label><input id="skill-name" className={inputClass} value={draft.name} onChange={(event) => updateDraft('name', event.target.value)} aria-invalid={Boolean(validation.name)} aria-describedby={validation.name ? 'skill-name-error' : undefined} maxLength={100} /><FieldError id="skill-name-error">{validation.name}</FieldError></div>
        <div className="min-w-0"><label className="text-[10px] font-bold uppercase tracking-wider text-[#c5c2bc]" htmlFor="skill-category">Category <span className="text-red-300">*</span></label><input id="skill-category" list="skill-category-options" className={inputClass} value={draft.category} onChange={(event) => updateDraft('category', event.target.value)} aria-invalid={Boolean(validation.category)} aria-describedby={validation.category ? 'skill-category-error' : 'skill-category-help'} maxLength={80} /><datalist id="skill-category-options">{categories.map((item) => <option value={item} key={item} />)}</datalist><FieldError id="skill-category-error">{validation.category}</FieldError><p id="skill-category-help" className="mt-2 text-xs text-[#77746f]">Choose Language for programming or spoken languages; enter each one as a skill name, such as Python, TypeScript, English, Punjabi, or Urdu.</p></div>
        <div className="min-w-0 sm:col-span-2"><label className="text-[10px] font-bold uppercase tracking-wider text-[#c5c2bc]" htmlFor="skill-description">Description <span className="ml-2 font-normal normal-case tracking-normal text-[#77746f]">Optional</span></label><textarea id="skill-description" className={`${inputClass} min-h-24`} value={draft.description} onChange={(event) => updateDraft('description', event.target.value)} maxLength={2000} /></div>
        <div className="min-w-0 sm:col-span-2"><label className="text-[10px] font-bold uppercase tracking-wider text-[#c5c2bc]" htmlFor="skill-logo">Logo URL <span className="ml-2 font-normal normal-case tracking-normal text-[#77746f]">Optional</span></label><input id="skill-logo" type="url" className={inputClass} value={draft.logo} onChange={(event) => updateDraft('logo', event.target.value)} aria-invalid={Boolean(validation.logo)} aria-describedby={validation.logo ? 'skill-logo-error' : undefined} placeholder="https://…" /><FieldError id="skill-logo-error">{validation.logo}</FieldError><div className="mt-3 flex flex-wrap items-center gap-4"><CloudinaryUploadButton onUploaded={(url) => updateDraft('logo', url)} accept="image/*" />{draft.logo && <SkillMark name={draft.name || 'Skill'} logo={draft.logo} />}</div></div>
        <div className="min-w-0"><label className="text-[10px] font-bold uppercase tracking-wider text-[#c5c2bc]" htmlFor="skill-expertise">Expertise percentage <span className="ml-2 font-normal normal-case tracking-normal text-[#77746f]">Optional</span></label><input id="skill-expertise" type="number" min="0" max="100" step="1" className={inputClass} value={draft.expertise} onChange={(event) => updateDraft('expertise', event.target.value)} aria-invalid={Boolean(validation.expertise)} aria-describedby={validation.expertise ? 'skill-expertise-error' : 'skill-expertise-help'} placeholder="Not set" /><FieldError id="skill-expertise-error">{validation.expertise}</FieldError><p id="skill-expertise-help" className="mt-2 text-xs text-[#77746f]">Leave blank until you choose a score from 0 to 100.</p><div className="mt-3 flex items-center gap-3"><div className="h-1.5 min-w-0 flex-1 overflow-hidden bg-white/10"><span className="block h-full bg-[#f06445] transition-[width] duration-300" style={{ width: `${expertisePreview ?? 0}%` }} /></div><span className="w-12 shrink-0 text-right font-mono text-xs tabular-nums">{expertisePreview === null ? 'Unset' : `${expertisePreview}%`}</span></div></div>
        <div className="min-w-0"><label className="text-[10px] font-bold uppercase tracking-wider text-[#c5c2bc]" htmlFor="skill-startedAt">Started using <span className="ml-2 font-normal normal-case tracking-normal text-[#77746f]">Optional</span></label><input id="skill-startedAt" type="date" className={inputClass} value={draft.startedAt} onChange={(event) => updateDraft('startedAt', event.target.value)} aria-invalid={Boolean(validation.startedAt)} aria-describedby={validation.startedAt ? 'skill-startedAt-error' : undefined} /><FieldError id="skill-startedAt-error">{validation.startedAt}</FieldError><p className="mt-2 text-xs text-[#77746f]">Duration is calculated automatically.</p></div>
        <div className="min-w-0 sm:col-span-2"><label className="text-[10px] font-bold uppercase tracking-wider text-[#c5c2bc]" htmlFor="skill-concepts">Key concepts <span className="ml-2 font-normal normal-case tracking-normal text-[#77746f]">Optional</span></label><div className="mt-2 flex gap-2"><input id="skill-concepts" className="min-h-11 min-w-0 flex-1 border border-white/10 bg-[#292929] px-3 text-sm text-white outline-none focus-visible:outline-2 focus-visible:outline-[#f06445]" value={conceptInput} onChange={(event) => setConceptInput(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); addConcept(); } }} maxLength={100} placeholder="Add a concept" /><AdminButton type="button" variant="secondary" onClick={addConcept}>Add</AdminButton></div>{draft.concepts.length > 0 && <ul className="mt-3 flex list-none flex-wrap gap-2 p-0">{draft.concepts.map((concept) => <li key={concept} className="inline-flex items-center gap-2 border border-white/15 px-2 py-1.5 text-xs text-[#c5c2bc]">{concept}<button type="button" aria-label={`Remove ${concept}`} className="text-[#9c9b98] hover:text-white focus-visible:outline-2 focus-visible:outline-[#f06445]" onClick={() => updateDraft('concepts', draft.concepts.filter((item) => item !== concept))}>×</button></li>)}</ul>}</div>
        <div className="min-w-0 sm:col-span-2"><div className="flex items-center justify-between gap-3"><label className="text-[10px] font-bold uppercase tracking-wider text-[#c5c2bc]" htmlFor="skill-project-search">Associated projects <span className="ml-2 font-normal normal-case tracking-normal text-[#77746f]">Optional</span></label><span className="font-mono text-[10px] text-[#9c9b98]">{draft.projects.length} selected</span></div><input id="skill-project-search" type="search" className={inputClass} value={projectSearch} onChange={(event) => setProjectSearch(event.target.value)} placeholder="Search projects…" aria-describedby="skill-projects-help" />{inferredProjectIds.size > 0 && <p role="status" className="mt-3 border border-amber-200/20 bg-amber-200/5 p-3 text-xs leading-5 text-amber-100">This skill has {inferredProjectIds.size} project links inferred from technology metadata. Review the preselected projects; saving confirms checked associations, while unchecked candidates stay private.</p>}{selectedProjectOptions.length > 0 ? <ul className="mt-3 flex list-none flex-wrap gap-2 p-0">{selectedProjectOptions.map((project) => <li key={project.id} className="inline-flex min-h-9 items-center gap-2 border border-[#f06445]/30 px-2 text-xs text-[#f4f2ee]">{project.name}{inferredProjectIds.has(project.id) && <span className="text-[9px] uppercase text-amber-200">Review</span>}<button type="button" aria-label={`Remove ${project.name} association`} onClick={() => updateDraft('projects', draft.projects.filter((id) => id !== project.id))} className="text-[#c5c2bc] hover:text-white">×</button></li>)}</ul> : <p className="mb-2 mt-3 text-xs text-[#77746f]">No projects selected.</p>}<div role="group" aria-label="Available projects" className="mt-3 max-h-56 overflow-y-auto border border-white/10 bg-[#242424]">{filteredProjectOptions.length ? filteredProjectOptions.map((project) => <label key={project.id} className="flex min-h-12 cursor-pointer items-center gap-3 border-b border-white/5 px-3 last:border-0 hover:bg-white/5"><input type="checkbox" checked={draft.projects.includes(project.id)} onChange={(event) => updateDraft('projects', event.target.checked ? [...new Set([...draft.projects, project.id])] : draft.projects.filter((id) => id !== project.id))} className="size-4 shrink-0 accent-[#f06445]" />{project.coverImage?.url ? <Image src={project.coverImage.url} alt="" width={32} height={32} unoptimized className="size-8 shrink-0 object-cover" /> : <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center border border-white/10 text-[10px] text-[#9c9b98]">{project.name.slice(0, 1)}</span>}<span className="min-w-0 flex-1 truncate text-xs text-[#d0cdc7]">{project.name}</span>{editingSkill?.sourceProjectIds?.includes(project.id) && !editingSkill.projects?.includes(project.id) && <span className="text-[9px] uppercase text-amber-200">Inferred</span>}{project.publicationStatus === 'draft' && <span className="text-[9px] uppercase text-amber-200">Draft</span>}</label>) : <p className="m-0 p-4 text-xs text-[#9c9b98]">No matching projects.</p>}</div><p id="skill-projects-help" className="mt-2 text-xs text-[#77746f]">Only selected project records are associated. Project technology metadata remains unchanged.</p><FieldError id="skill-projects-error">{validation.projects}</FieldError></div>
        <label className="flex min-h-11 items-center gap-3 text-xs font-semibold text-[#d0cdc7]" htmlFor="skill-featured"><input id="skill-featured" type="checkbox" checked={draft.featured} onChange={(event) => updateDraft('featured', event.target.checked)} className="size-4 accent-[#f06445] focus-visible:outline-2 focus-visible:outline-[#f06445]" />Featured skill</label>
        <label className="flex min-h-11 items-center gap-3 text-xs font-semibold text-[#d0cdc7]" htmlFor="skill-isPublished"><input id="skill-isPublished" type="checkbox" checked={draft.isPublished} onChange={(event) => updateDraft('isPublished', event.target.checked)} className="size-4 accent-[#f06445] focus-visible:outline-2 focus-visible:outline-[#f06445]" />Published on portfolio</label>
        <div className="min-w-0"><label className="text-[10px] font-bold uppercase tracking-wider text-[#c5c2bc]" htmlFor="skill-displayOrder">Display order</label><input id="skill-displayOrder" type="number" min="0" max="100000" step="1" className={inputClass} value={draft.displayOrder} onChange={(event) => updateDraft('displayOrder', event.target.value)} aria-invalid={Boolean(validation.displayOrder)} aria-describedby={validation.displayOrder ? 'skill-displayOrder-error' : undefined} /><FieldError id="skill-displayOrder-error">{validation.displayOrder}</FieldError></div>
        <div className="flex flex-wrap items-end gap-3 sm:col-span-2"><AdminButton type="submit" busy={busy}>{busy ? 'Saving…' : editing ? 'Save changes' : 'Create skill'}</AdminButton>{editing && <AdminButton type="button" variant="secondary" disabled={busy} onClick={() => resetDraft()}>Cancel editing</AdminButton>}</div>
      </form>

      <section aria-labelledby="skills-list-title" className="min-w-0 border border-white/10 bg-[#1e1e1e] p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3"><h2 id="skills-list-title" className="text-lg font-bold">Skills <span className="text-xs font-normal text-[#9c9b98]">({total})</span></h2></div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-xs text-[#9c9b98] sm:col-span-2" htmlFor="skills-search">Search by name<input id="skills-search" className={inputClass} value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search skills…" /></label>
          <label className="text-xs text-[#9c9b98]" htmlFor="skills-category-filter">Category<select id="skills-category-filter" className={inputClass} value={categoryFilter} onChange={(event) => { setCategoryFilter(event.target.value); setPage(1); }}><option value="all">All categories</option>{categories.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
          <label className="text-xs text-[#9c9b98]" htmlFor="skills-status-filter">Publication<select id="skills-status-filter" className={inputClass} value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setPage(1); }}><option value="all">All statuses</option><option value="published">Published</option><option value="draft">Draft</option></select></label>
          <label className="text-xs text-[#9c9b98]" htmlFor="skills-sort">Sort by<select id="skills-sort" className={inputClass} value={sortBy} onChange={(event) => { setSortBy(event.target.value); setPage(1); }}><option value="name">Name</option><option value="category">Category</option><option value="displayOrder">Display order</option></select></label>
          <label className="text-xs text-[#9c9b98] sm:col-span-2" htmlFor="skills-sort-order">Direction<select id="skills-sort-order" className={inputClass} value={sortOrder} onChange={(event) => setSortOrder(event.target.value as 'asc' | 'desc')}><option value="asc">Ascending</option><option value="desc">Descending</option></select></label>
        </div>
        {loadError && <div role="alert" className="mt-4 border border-red-400/30 bg-red-400/5 p-3 text-sm text-red-200"><p>{loadError}</p><AdminButton type="button" variant="secondary" className="mt-3" onClick={refreshList}>Retry</AdminButton></div>}
        {loading ? <AdminSkeleton rows={5} className="mt-5" /> : !items.length ? <div className="py-10 text-center"><p className="text-sm font-semibold">{search || categoryFilter !== 'all' || statusFilter !== 'all' ? 'No matching skills' : 'No skills yet'}</p><p className="mt-2 text-sm text-[#9c9b98]">{search || categoryFilter !== 'all' || statusFilter !== 'all' ? 'Adjust your search or filters.' : 'Add a skill using the form.'}</p></div> : <>
          <div className="mt-4 overflow-x-auto"><table className="w-full min-w-235 border-collapse text-left text-xs"><thead><tr className="border-b border-white/10 text-[9px] uppercase tracking-wider text-[#9c9b98]"><th className="px-2 py-3 font-semibold">Skill</th><th className="px-2 py-3 font-semibold">Category</th><th className="px-2 py-3 font-semibold">Expertise</th><th className="px-2 py-3 font-semibold">Started</th><th className="px-2 py-3 font-semibold">Duration</th><th className="px-2 py-3 font-semibold">Projects</th><th className="px-2 py-3 font-semibold">Status</th><th className="px-2 py-3 font-semibold">Featured</th><th className="sticky right-0 z-20 min-w-64 bg-[#1e1e1e] px-2 py-3 font-semibold">Actions</th></tr></thead><tbody className="divide-y divide-white/10">{items.map((skill) => {
            const hasUnreviewedLinks = Boolean(skill.sourceProjectIds?.length || skill.sourceProjectId);
            const canQuickSave = Boolean(skill.name?.trim() && skill.category?.trim() && !hasUnreviewedLinks);
            const isBusy = busyId === skill.id;
            const projectCount = linkedProjectIds(skill).length;
            return <tr key={skill.id} className="align-top">
              <td className="px-2 py-3"><div className="flex min-w-0 items-center gap-2"><SkillMark name={skill.name} logo={skill.logo} /><span className="max-w-32 wrap-break-word font-semibold text-[#f4f2ee]">{skill.name}</span></div></td>
              <td className="max-w-32 wrap-break-word px-2 py-4 text-[#c5c2bc]">{skill.category || 'Not set'}</td>
              <td className="px-2 py-4 font-mono tabular-nums text-[#c5c2bc]">{typeof skill.expertise === 'number' ? `${skill.expertise}%` : 'Not set'}</td>
              <td className="px-2 py-4 text-[#c5c2bc]">{skill.startedAt?.slice(0, 10) || 'Not specified'}</td>
              <td className="max-w-40 px-2 py-4 text-[#9c9b98]">{skill.experienceDuration ?? 'Experience duration not specified'}</td>
              <td className="px-2 py-4 text-[#c5c2bc]">{projectCount}{hasUnreviewedLinks && <span className="mt-1 block text-[9px] uppercase text-amber-200">Review links</span>}</td>
              <td className="px-2 py-4"><span className={skill.isPublished ? 'text-emerald-200' : 'text-[#9c9b98]'}>{skill.isPublished ? 'Published' : 'Draft'}</span></td>
              <td className="px-2 py-4 text-[#c5c2bc]">{skill.featured ? 'Yes' : 'No'}</td>
              <td className="sticky right-0 z-10 min-w-64 bg-[#1e1e1e] px-2 py-3"><div className="flex flex-wrap gap-1.5">
                <AdminButton type="button" variant="secondary" className="min-h-8 px-2" disabled={busyId !== null || busy || deleting} onClick={() => setViewingSkill(skill)}>View</AdminButton>
                <AdminButton type="button" variant="secondary" className="min-h-8 px-2" disabled={busyId !== null || busy || deleting} onClick={() => startEditing(skill)}>Edit</AdminButton>
                <AdminButton type="button" variant="secondary" className="min-h-8 px-2" busy={isBusy} disabled={busyId !== null || busy || deleting || !canQuickSave} onClick={() => void toggleSkill(skill, { isPublished: !skill.isPublished })}>{skill.isPublished ? 'Unpublish' : 'Publish'}</AdminButton>
                <AdminButton type="button" variant="secondary" className="min-h-8 px-2" disabled={busyId !== null || busy || deleting || !canQuickSave} onClick={() => void toggleSkill(skill, { featured: !skill.featured })}>{skill.featured ? 'Unfeature' : 'Feature'}</AdminButton>
                <AdminButton type="button" variant="danger" className="min-h-8 px-2" disabled={busyId !== null || busy || deleting} onClick={() => setDeleteId(skill.id)}>Delete</AdminButton>
              </div>{hasUnreviewedLinks && <p className="mb-0 mt-2 text-[10px] text-amber-200/80">Review inferred links in Edit before quick actions.</p>}{skill.legacyProficiency !== undefined && <p className="mb-0 mt-2 text-[10px] text-amber-200/80">Legacy proficiency retained for review.</p>}</td>
            </tr>;
          })}</tbody></table></div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-[#9c9b98]"><span>Page {page} of {pages}</span><div className="flex gap-2"><AdminButton type="button" variant="secondary" disabled={page <= 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>Previous</AdminButton><AdminButton type="button" variant="secondary" disabled={page >= pages} onClick={() => setPage((current) => Math.min(pages, current + 1))}>Next</AdminButton></div></div>
        </>}
      </section>
    </div>
    <dialog ref={previewDialogRef} onCancel={() => setViewingSkill(null)} onClick={(event) => { if (event.target === event.currentTarget) setViewingSkill(null); }} aria-labelledby="skill-preview-title" className="m-auto max-h-[calc(100dvh-2rem)] w-[min(38rem,calc(100vw-2rem))] overflow-y-auto border border-white/15 bg-[#1e1e1e] p-6 text-[#f4f2ee] backdrop:bg-black/75">
      {viewingSkill && <article><div className="flex items-start justify-between gap-4"><div className="flex min-w-0 items-center gap-3"><SkillMark name={viewingSkill.name} logo={viewingSkill.logo} /><div><p className="m-0 text-[10px] uppercase tracking-wider text-[#f06445]">{viewingSkill.category}</p><h2 id="skill-preview-title" className="mt-1 wrap-break-word text-xl font-bold">{viewingSkill.name}</h2></div></div><AdminButton type="button" variant="secondary" onClick={() => setViewingSkill(null)}>Close</AdminButton></div><p className="mt-4 text-sm text-[#c5c2bc]">{viewingSkill.description || 'No description provided.'}</p><p className="font-mono text-xs text-[#9c9b98]">Expertise: {typeof viewingSkill.expertise === 'number' ? `${viewingSkill.expertise}%` : 'Not set'} · Started: {viewingSkill.startedAt?.slice(0, 10) || 'Not specified'} · {viewingSkill.experienceDuration ?? 'Experience duration not specified'}</p><h3 className="mt-6 text-xs font-bold uppercase tracking-wider text-[#f06445]">Associated projects</h3>{viewingSkill.relatedProjects?.length ? <ul className="m-0 list-none divide-y divide-white/10 p-0">{viewingSkill.relatedProjects.map((project) => <li key={project.id} className="py-3"><p className="m-0 text-sm font-semibold">{project.name}</p>{project.summary && <p className="mb-0 mt-1 text-xs text-[#9c9b98]">{project.summary}</p>}</li>)}</ul> : <p className="text-sm text-[#9c9b98]">No projects are associated with this skill.</p>}</article>}
    </dialog>
    <ConfirmDialog id="skill-delete-confirm" open={deleteId !== null} title="Delete this skill?" description="This permanently removes the skill and its project associations. Projects themselves are not changed." confirmLabel="Delete skill" danger busy={deleting} onCancel={() => { if (!deleting) setDeleteId(null); }} onConfirm={() => void removeSkill()} />
  </div>;
}
