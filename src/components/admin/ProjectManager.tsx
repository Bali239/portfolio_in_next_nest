'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useFieldArray, useForm, useWatch, type Control, type UseFormRegister, type UseFormSetValue } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { apiRequest } from '@/lib/api/client';
import { CloudinaryUploadButton } from './CloudinaryUploadButton';
import { AdminButton, AdminSkeleton, ConfirmDialog, ValidationSummary, useAdminToast, useUnsavedChanges, type ValidationIssue } from './Feedback';

type ImageValue = { url: string; alt: string; caption?: string; order?: number };
type Project = {
  id: string; name: string; summary?: string; description?: string; slug?: string; category?: string; role?: string; client?: string;
  year?: number; duration?: string; startedAt?: string; completedAt?: string; status?: string; projectTypes?: string[]; featured?: boolean; publicationStatus?: string;
  coverImage?: ImageValue; gallery?: ImageValue[]; technologies?: string[]; libraries?: string[]; features?: string[]; challenges?: string[]; outcomes?: string[]; highlights?: string[];
  stack?: Record<string, string[]>; githubUrls?: string[]; githubUrl?: string; repositoryUrl?: string; liveUrl?: string; caseStudyUrl?: string;
  links?: Array<{ label: string; url: string; type: string }>; metrics?: Array<{ label: string; value: string; description?: string }>;
  featureDetails?: Array<{ title: string; description: string; icon?: string }>;
  challengeDetails?: Array<{ title: string; problem: string; solution: string; technicalExplanation?: string }>;
  futureImprovements?: Array<{ title: string; description: string; priority?: string }>;
  problemSolution?: Record<string, string>; architecture?: Record<string, string>;
  projectOutcomes?: string; achievements?: string; lessonsLearned?: string;
};

const httpUrl = (label: string) => z.string().trim().refine((value) => !value || /^https?:\/\//i.test(value), `${label} must be a valid HTTP(S) URL`);
const mediaUrl = (label: string) => z.string().trim().refine((value) => !value || /^https?:\/\//i.test(value) || value.startsWith('/'), `${label} must be an HTTP(S) URL or client-relative path`);
const item = z.object({ value: z.string().trim().min(1, 'Enter a value').max(120) });
const image = z.object({ url: mediaUrl('Image URL'), alt: z.string().trim().max(160), caption: z.string().trim().max(240).optional(), order: z.coerce.number().int().min(0).optional() }).refine((value) => !value.url || value.alt.length > 0, { path: ['alt'], message: 'Alt text is required when an image exists' });
const multiline = z.string();
const projectTypeValues = ['full-stack', 'ai', 'ml', 'rag', 'agentic-ai', 'other'] as const;
const projectTypeOptions = [
  { value: 'full-stack', label: 'Full-stack' },
  { value: 'ai', label: 'AI' },
  { value: 'ml', label: 'ML' },
  { value: 'rag', label: 'RAG' },
  { value: 'agentic-ai', label: 'Agentic AI' },
  { value: 'other', label: 'Other' },
] as const;
const formSchema = z.object({
  name: z.string().trim().min(1, 'Project title is required').max(160), slug: z.string().trim().regex(/^$|^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase words separated by hyphens'), summary: z.string().trim().min(1, 'Short description is required').max(500), description: z.string().trim().max(5000), category: z.string().trim().max(80), projectTypes: z.array(z.enum(projectTypeValues)).max(projectTypeValues.length), role: z.string().trim().max(120), client: z.string().trim().max(120), year: z.coerce.number().int().min(1900).max(2200), duration: z.string().trim().max(80), startedAt: z.string().regex(/^$|^\d{4}-\d{2}-\d{2}$/, 'Use a valid date'), completedAt: z.string().regex(/^$|^\d{4}-\d{2}-\d{2}$/, 'Use a valid date'), status: z.enum(['in-progress', 'completed', 'archived']), featured: z.boolean(), publicationStatus: z.enum(['draft', 'published']),
  coverImage: image, gallery: z.array(image).max(30), technologies: z.array(item), libraries: z.array(item), stack: z.object({ frontend: z.array(item), backend: z.array(item), database: z.array(item), aiMl: z.array(item), infrastructure: z.array(item), tools: z.array(item) }),
  links: z.array(z.object({ label: z.string().trim().min(1).max(100), url: httpUrl('Link URL').min(1), type: z.string().trim().min(1).max(60) })).max(30), githubUrls: multiline, repositoryUrl: httpUrl('Repository URL'), liveUrl: httpUrl('Live URL'), caseStudyUrl: httpUrl('Case study URL'),
  problemSolution: z.object({ problemStatement: z.string().max(3000), proposedSolution: z.string().max(3000), targetAudience: z.string().max(1000), whyBuilt: z.string().max(3000) }),
  featureDetails: z.array(z.object({ title: z.string().trim().min(1).max(120), description: z.string().trim().min(1).max(500), icon: z.string().trim().max(80) })).max(50),
  architecture: z.object({ overview: z.string().max(5000), diagramUrl: mediaUrl('Diagram URL'), diagramAlt: z.string().max(160), frontend: z.string().max(3000), backend: z.string().max(3000), database: z.string().max(3000), integrations: z.string().max(3000), decisions: z.string().max(3000) }),
  challengeDetails: z.array(z.object({ title: z.string().trim().min(1).max(160), problem: z.string().trim().min(1).max(1000), solution: z.string().trim().min(1).max(1000), technicalExplanation: z.string().max(2000) })).max(30),
  projectOutcomes: z.string().max(5000), achievements: z.string().max(5000), lessonsLearned: z.string().max(5000), metrics: z.array(z.object({ label: z.string().trim().min(1).max(80), value: z.string().trim().min(1).max(80), description: z.string().max(240) })).max(30), futureImprovements: z.array(z.object({ title: z.string().trim().min(1).max(160), description: z.string().trim().min(1).max(1000), priority: z.enum(['low', 'medium', 'high']) })).max(30),
  legacyFeatures: z.array(z.string()), legacyChallenges: z.array(z.string()), legacyOutcomes: z.array(z.string().trim().min(1, 'Enter an outcome').max(120, 'Keep each outcome to 120 characters or fewer')), legacyHighlights: z.array(z.string()),
}).refine((value) => !value.startedAt || !value.completedAt || value.startedAt <= value.completedAt, { path: ['completedAt'], message: 'Completion date must be on or after the start date' });
type FormValues = z.infer<typeof formSchema>;
type FormInput = z.input<typeof formSchema>;
const field = 'mt-2 w-full border border-white/10 bg-[#292929] p-3 text-sm text-white outline-none focus:border-[#f06445] aria-invalid:border-red-400';
const label = 'text-[10px] font-bold uppercase tracking-wider text-[#9c9b98]';
const tabs = ['Overview', 'Media', 'Technology Stack', 'Links', 'Problem & Solution', 'Features', 'Architecture', 'Challenges', 'Results & Learnings', 'Future Improvements', 'Publishing'] as const;
type Tab = typeof tabs[number];
const emptyImage = (): ImageValue => ({ url: '', alt: '', caption: '', order: 0 });
const blank = (): FormValues => ({ name: '', slug: '', summary: '', description: '', category: '', projectTypes: [], role: '', client: '', year: new Date().getFullYear(), duration: '', startedAt: '', completedAt: '', status: 'completed', featured: false, publicationStatus: 'draft', coverImage: emptyImage(), gallery: [], technologies: [], libraries: [], stack: { frontend: [], backend: [], database: [], aiMl: [], infrastructure: [], tools: [] }, links: [], githubUrls: '', repositoryUrl: '', liveUrl: '', caseStudyUrl: '', problemSolution: { problemStatement: '', proposedSolution: '', targetAudience: '', whyBuilt: '' }, featureDetails: [], architecture: { overview: '', diagramUrl: '', diagramAlt: '', frontend: '', backend: '', database: '', integrations: '', decisions: '' }, challengeDetails: [], projectOutcomes: '', achievements: '', lessonsLearned: '', metrics: [], futureImprovements: [], legacyFeatures: [], legacyChallenges: [], legacyOutcomes: [], legacyHighlights: [] });
const asItems = (values?: string[]) => (values ?? []).map((value) => ({ value }));
const asLines = (values?: string[]) => values?.join('\n') ?? '';
const slugify = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const errorText = (value: unknown) => value && typeof value === 'object' && 'message' in value ? String(value.message ?? '') : '';
const projectFieldLimits: Record<string, number> = { name: 160, summary: 500, description: 5000, category: 80, role: 120, client: 120, duration: 80 };
const projectTabByField: Record<string, Tab> = {
  name: 'Overview', slug: 'Overview', summary: 'Overview', description: 'Overview', category: 'Overview', role: 'Overview', client: 'Overview', year: 'Overview', duration: 'Overview', startedAt: 'Overview', completedAt: 'Overview',
  coverImage: 'Media', gallery: 'Media', technologies: 'Technology Stack', libraries: 'Technology Stack', stack: 'Technology Stack',
  links: 'Links', githubUrls: 'Links', repositoryUrl: 'Links', liveUrl: 'Links', caseStudyUrl: 'Links',
  problemSolution: 'Problem & Solution', featureDetails: 'Features', architecture: 'Architecture', challengeDetails: 'Challenges',
  projectOutcomes: 'Results & Learnings', achievements: 'Results & Learnings', lessonsLearned: 'Results & Learnings', metrics: 'Results & Learnings', legacyOutcomes: 'Results & Learnings', legacyHighlights: 'Results & Learnings', legacyFeatures: 'Features', legacyChallenges: 'Challenges', futureImprovements: 'Future Improvements',
  status: 'Publishing', featured: 'Publishing', publicationStatus: 'Publishing',
};

function collectValidationIssues(value: unknown, path = ''): ValidationIssue[] {
  if (!value || typeof value !== 'object') return [];
  const record = value as Record<string, unknown>;
  if (typeof record.message === 'string' && record.message) return [{ id: path, label: path.split('.').map((part) => /^\d+$/.test(part) ? `item ${Number(part) + 1}` : part.replace(/[A-Z]/g, (letter) => ` ${letter}`)).join(' ').replace(/^./, (letter) => letter.toUpperCase()), message: record.message }];
  return Object.entries(record).flatMap(([key, child]) => {
    if (['ref', 'type', 'types'].includes(key)) return [];
    return collectValidationIssues(child, path ? `${path}.${key}` : key);
  });
}

type ProjectAreaRegister = UseFormRegister<FormInput> & { control: Control<FormInput>; setValue: UseFormSetValue<FormInput>; outcomeErrors: unknown };
function TextField({ register, name, title, type = 'text', placeholder = '', error }: { register: ProjectAreaRegister; name: keyof FormInput; title: string; type?: string; placeholder?: string; error?: unknown }) {
  const maxLength = projectFieldLimits[String(name)];
  const currentValue = useWatch({ control: register.control, name: name as never }) as string | number | undefined;
  const errorId = `project-error-${String(name)}`;
  const countId = `project-count-${String(name)}`;
  return <label className={label}>{title}{['name', 'summary'].includes(String(name)) ? <span className="ml-1 text-red-300" aria-label="required">*</span> : <span className="ml-2 font-normal normal-case tracking-normal text-[#77746f]">Optional</span>}<input id={String(name)} {...register(name, maxLength ? { maxLength } : undefined)} type={type} placeholder={placeholder} maxLength={maxLength} className={`${field} aria-invalid:border-red-400`} aria-invalid={Boolean(error)} aria-required={['name', 'summary'].includes(String(name))} aria-describedby={error ? errorId : maxLength ? countId : undefined} />{errorText(error) && <p id={errorId} role="alert" className="mt-1 normal-case tracking-normal text-red-300">{errorText(error)}</p>}{maxLength && <p id={countId} className="mt-1 text-right text-xs text-[#9c9b98]">{String(currentValue ?? '').length}/{maxLength}</p>}</label>;
}
function Area({ register, name, title, placeholder = '', wide = false, error }: { register: ProjectAreaRegister; name: string; title: string; placeholder?: string; wide?: boolean; error?: unknown }) {
  const { control, setValue, outcomeErrors } = register;
  const outcomes = useWatch({ control, name: 'legacyOutcomes' }) ?? [];
  return <div className={wide ? 'sm:col-span-2' : ''}><label className={label}>{title}<textarea {...register(name as never)} placeholder={placeholder} className={`${field} min-h-28`} aria-invalid={Boolean(error)} />{errorText(error) && <p role="alert" className="mt-1 normal-case tracking-normal text-red-300">{errorText(error)}</p>}</label>{name === 'projectOutcomes' && <div className="mt-5 border-t border-white/10 pt-4"><div className="mb-3"><p className={label}>Outcome bullets</p><p className="mt-1 text-xs text-[#9c9b98]">Each bullet appears as a project result. Keep each one within 120 characters.</p></div><div className="grid gap-3">{outcomes.map((value, index) => { const outcomeError = Array.isArray(outcomeErrors) ? outcomeErrors[index] : undefined; const isOverLimit = value.length > 120; return <div key={index}><div className="flex gap-2"><input id={`legacyOutcomes-${index}`} value={value} maxLength={120} className={`${field} mt-0`} placeholder="Describe one measurable or practical result" aria-label={`Outcome ${index + 1}`} aria-invalid={Boolean(outcomeError) || isOverLimit} onChange={(event) => { const next = [...outcomes]; next[index] = event.target.value; setValue('legacyOutcomes', next, { shouldDirty: true }); }} /><button type="button" className="border border-white/15 px-3 text-xs text-red-300" aria-label={`Remove outcome ${index + 1}`} onClick={() => setValue('legacyOutcomes', outcomes.filter((_, itemIndex) => itemIndex !== index), { shouldDirty: true, shouldValidate: true })}>Remove</button></div><div className="mt-1 flex justify-between text-xs"><span className={outcomeError || isOverLimit ? 'text-red-300' : 'text-[#9c9b98]'}>{errorText(outcomeError) || (isOverLimit ? 'Shorten this outcome to save.' : 'Outcome bullet')}</span><span className={isOverLimit ? 'text-red-300' : 'text-[#9c9b98]'}>{value.length}/120</span></div></div>; })}</div><button type="button" className="mt-3 text-xs font-bold text-[#f06445]" onClick={() => setValue('legacyOutcomes', [...outcomes, ''], { shouldDirty: true })}>+ Add outcome</button></div>}</div>;
}
export function ProjectManager() {
  const [projects, setProjects] = useState<Project[]>([]); const [editing, setEditing] = useState<string | null>(null); const [notice, setNotice] = useState(''); const [projectsError, setProjectsError] = useState(''); const [loadingProjects, setLoadingProjects] = useState(true); const [search, setSearch] = useState(''); const [filter, setFilter] = useState('all'); const [tab, setTab] = useState<Tab>('Overview');
  const [draftReady, setDraftReady] = useState(false); const [editorRevision, setEditorRevision] = useState(0); const [deleteTarget, setDeleteTarget] = useState<string | null>(null); const [pendingEdit, setPendingEdit] = useState<Project | null>(null); const [deleting, setDeleting] = useState(false); const [saving, setSaving] = useState(false); const [pendingPublish, setPendingPublish] = useState<FormValues | null>(null); const [selectedProjects, setSelectedProjects] = useState<string[]>([]); const [page, setPage] = useState(1); const [sortBy, setSortBy] = useState<'name' | 'year'>('name'); const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const formRef = useRef<HTMLFormElement>(null);
  const notify = useAdminToast();
  const { register: baseRegister, control, handleSubmit, reset, setValue, formState: { errors, isSubmitting, isDirty } } = useForm<FormInput, unknown, FormValues>({ resolver: zodResolver(formSchema), defaultValues: blank(), mode: 'onBlur' });
  useUnsavedChanges(isDirty || isSubmitting || saving);
  const register = Object.assign(baseRegister, { control, setValue, outcomeErrors: errors.legacyOutcomes }) as ProjectAreaRegister;
  const watched = useWatch({ control });
  const technologies = useFieldArray({ control, name: 'technologies' }); const libraries = useFieldArray({ control, name: 'libraries' }); const gallery = useFieldArray({ control, name: 'gallery' }); const links = useFieldArray({ control, name: 'links' }); const features = useFieldArray({ control, name: 'featureDetails' }); const challenges = useFieldArray({ control, name: 'challengeDetails' }); const metrics = useFieldArray({ control, name: 'metrics' }); const improvements = useFieldArray({ control, name: 'futureImprovements' });
  const stacks = { frontend: useFieldArray({ control, name: 'stack.frontend' }), backend: useFieldArray({ control, name: 'stack.backend' }), database: useFieldArray({ control, name: 'stack.database' }), aiMl: useFieldArray({ control, name: 'stack.aiMl' }), infrastructure: useFieldArray({ control, name: 'stack.infrastructure' }), tools: useFieldArray({ control, name: 'stack.tools' }) };
  const load = async () => {
    setLoadingProjects(true);
    setProjectsError('');
    try { setProjects(await apiRequest<Project[]>('/api/projects/admin/all')); }
    catch (error) { setProjectsError(error instanceof Error ? error.message : 'Unable to load projects. Try again.'); }
    finally { setLoadingProjects(false); }
  };
  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => active ? load() : undefined);
    return () => { active = false; };
  }, []);
  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const saved = JSON.parse(localStorage.getItem('portfolio_project_draft') ?? 'null') as { draft?: Partial<FormValues>; editing?: string | null; dirty?: boolean } | null;
        if (saved?.draft) {
          const restoredDirty = saved.dirty ?? !saved.editing;
          reset({ ...blank(), ...saved.draft }, restoredDirty ? { keepDefaultValues: true } : undefined);
          setEditing(saved.editing ?? null);
        }
      } catch {
        localStorage.removeItem('portfolio_project_draft');
      } finally {
        setDraftReady(true);
      }
    });
    return () => { active = false; };
  }, [reset]);
  useEffect(() => {
    if (!draftReady) return;
    if (isDirty || editing) localStorage.setItem('portfolio_project_draft', JSON.stringify({ draft: watched, editing, dirty: isDirty }));
    else localStorage.removeItem('portfolio_project_draft');
  }, [watched, editing, draftReady, isDirty]);
  const loadProject = (project: Project) => { const base = blank(); reset({ ...base, ...project, projectTypes: project.projectTypes ?? [], status: project.status === 'in-progress' || project.status === 'archived' ? project.status : 'completed', publicationStatus: project.publicationStatus === 'published' ? 'published' : 'draft', coverImage: project.coverImage ?? emptyImage(), gallery: project.gallery ?? [], technologies: asItems(project.technologies), libraries: asItems(project.libraries), stack: Object.fromEntries(Object.keys(base.stack).map((key) => [key, asItems(project.stack?.[key])])) as FormValues['stack'], links: project.links ?? [], githubUrls: asLines(project.githubUrls?.length ? project.githubUrls : project.githubUrl ? [project.githubUrl] : []), problemSolution: { ...base.problemSolution, ...project.problemSolution }, architecture: { ...base.architecture, ...project.architecture }, featureDetails: project.featureDetails?.length ? project.featureDetails : (project.features ?? []).map((title) => ({ title, description: title, icon: '' })), challengeDetails: project.challengeDetails ?? [], metrics: project.metrics ?? [], futureImprovements: (project.futureImprovements ?? []).map((entry) => ({ ...entry, priority: (entry.priority === 'low' || entry.priority === 'high') ? entry.priority : 'medium' })), legacyFeatures: project.features ?? [], legacyChallenges: project.challenges ?? [], legacyOutcomes: project.outcomes ?? [], legacyHighlights: project.highlights ?? [] } as FormInput); setEditorRevision((revision) => revision + 1); setEditing(project.id); setTab('Overview'); setNotice(`Editing ${project.name}.`); requestAnimationFrame(() => { formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); document.getElementById('name')?.focus({ preventScroll: true }); }); };
  const edit = (project: Project) => { if (isDirty) { setPendingEdit(project); return; } loadProject(project); };
  const confirmEdit = () => { if (!pendingEdit) return; const project = pendingEdit; setPendingEdit(null); loadProject(project); };
  const cancel = () => { if (isDirty && !window.confirm('Discard your unsaved project changes and start a new project?')) return; reset(blank()); setEditorRevision((revision) => revision + 1); setEditing(null); localStorage.removeItem('portfolio_project_draft'); setNotice(''); setSelectedProjects([]); setTab('Overview'); };
  const save = async (values: FormValues) => { const clean = (items: Array<{ value: string }>) => items.map((entry) => entry.value.trim()).filter(Boolean); const githubUrls = values.githubUrls.split('\n').map((value) => value.trim()).filter(Boolean); const payload = { ...values, slug: values.slug || slugify(values.name), coverImage: values.coverImage.url ? values.coverImage : undefined, gallery: values.gallery.map((entry, index) => ({ ...entry, order: index })), technologies: clean(values.technologies), libraries: clean(values.libraries), stack: Object.fromEntries(Object.entries(values.stack).map(([key, value]) => [key, clean(value)])), githubUrls, githubUrl: githubUrls[0] ?? '', features: values.featureDetails.length ? values.featureDetails.map((entry) => entry.title) : values.legacyFeatures, challenges: values.challengeDetails.length ? values.challengeDetails.map((entry) => entry.title) : values.legacyChallenges, outcomes: values.legacyOutcomes, highlights: values.legacyHighlights, architecture: { ...values.architecture, diagramUrl: values.architecture.diagramUrl || undefined } };
    try { await apiRequest(editing ? `/api/projects/admin/${editing}` : '/api/projects/admin', { method: editing ? 'PATCH' : 'POST', body: JSON.stringify(payload) }); localStorage.removeItem('portfolio_project_draft'); reset(blank()); setEditorRevision((revision) => revision + 1); setEditing(null); setNotice('Project saved successfully.'); notify(editing ? 'Project updated successfully.' : 'Project created successfully.'); await load(); } catch (error) { const message = error instanceof Error ? error.message : 'Unable to save project. Your changes are still here.'; setNotice(message); notify(message, 'error'); }
  };
  const remove = (id: string) => setDeleteTarget(id);
  const confirmDelete = async () => {
    const ids = deleteTarget === 'bulk' ? selectedProjects : deleteTarget ? [deleteTarget] : [];
    if (!ids.length) return;
    setDeleting(true);
    const results = await Promise.allSettled(ids.map((id) => apiRequest(`/api/projects/admin/${id}`, { method: 'DELETE' })));
    const succeeded = results.filter((result) => result.status === 'fulfilled').length;
    const failed = results.length - succeeded;
    if (failed === 0) notify(succeeded === 1 ? 'Project deleted.' : `${succeeded} projects deleted.`);
    else notify(`${succeeded} deleted; ${failed} could not be deleted. Refresh and retry the remaining projects.`, 'error');
    if ((page - 1) * 10 >= visible.length - succeeded) setPage((current) => Math.max(1, current - 1));
    setSelectedProjects([]);
    setDeleteTarget(null);
    setDeleting(false);
    await load();
  };
  const confirmPublish = async () => {
    if (!pendingPublish || saving) return;
    const values = pendingPublish;
    setPendingPublish(null);
    setSaving(true);
    try { await save(values); }
    finally { setSaving(false); }
  };
  const validationIssues = collectValidationIssues(errors);
  const focusIssue = (issue: ValidationIssue) => {
    const root = issue.id.split('.')[0];
    setTab(projectTabByField[root] ?? 'Overview');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const namedField = Array.from(document.querySelectorAll<HTMLElement>('[name]')).find((element) => (element as HTMLInputElement).name === issue.id);
      const field = namedField ?? document.getElementById(issue.id.replaceAll('.', '-')) ?? (issue.id.startsWith('legacyOutcomes.') ? document.getElementById(`legacyOutcomes-${issue.id.split('.')[1]}`) : null);
      field?.focus();
      field?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }));
  };
  const handleInvalid = (formErrors: unknown) => {
    const issues = collectValidationIssues(formErrors);
    setNotice(issues.length ? `Please correct ${issues.length} project field${issues.length === 1 ? '' : 's'} before saving.` : 'Please review the project fields before saving.');
    if (issues[0]) focusIssue(issues[0]);
  };
  const submitProject = async (values: FormValues) => {
    const currentProject = projects.find((project) => project.id === editing);
    if (values.publicationStatus === 'published' && currentProject?.publicationStatus !== 'published') {
      setPendingPublish(values);
      return;
    }
    await save(values);
  };
  const visible = projects.filter((project) => (filter === 'all' || project.publicationStatus === filter || project.status === filter) && `${project.name} ${project.category ?? ''}`.toLowerCase().includes(search.toLowerCase())).sort((left, right) => {
    const comparison = sortBy === 'name' ? left.name.localeCompare(right.name) : (left.year ?? 0) - (right.year ?? 0);
    return sortOrder === 'asc' ? comparison : -comparison;
  });
  const pageSize = 10;
  const pageCount = Math.max(1, Math.ceil(visible.length / pageSize));
  const pageProjects = visible.slice((page - 1) * pageSize, page * pageSize);
  const allPageSelected = pageProjects.length > 0 && pageProjects.every((project) => selectedProjects.includes(project.id));
  type StringArrayField = { fields: Array<{ id: string }>; remove: (index: number) => void; append: (value: { value: string }) => void };
  const addItems = (title: string, name: string, array: StringArrayField, placeholder: string) => <div className="sm:col-span-2"><p className={label}>{title}</p>{array.fields.map((entry, index) => <div className="mt-2 flex gap-2" key={entry.id}><input {...register(`${name}.${index}.value` as never)} className={`${field} mt-0`} placeholder={placeholder} /><button type="button" className="border border-white/15 px-3 text-xs text-red-300" onClick={() => array.remove(index)}>Remove</button></div>)}<button type="button" className="mt-3 text-xs font-bold text-[#f06445]" onClick={() => array.append({ value: '' })}>+ Add</button></div>;
  const selectedProjectTypes = watched.projectTypes ?? [];
  const projectTypeSelector = <fieldset className="mb-5 border border-white/10 p-4"><legend className={label}>Project types <span className="ml-2 font-normal normal-case tracking-normal text-[#77746f]">Select all that apply</span></legend><div className="mt-3 flex flex-wrap gap-3">{projectTypeOptions.map((option) => <label key={option.value} className="inline-flex cursor-pointer items-center gap-2 text-sm text-[#d3d1cd]"><input type="checkbox" value={option.value} checked={selectedProjectTypes.includes(option.value)} onChange={(event) => setValue('projectTypes', event.target.checked ? [...selectedProjectTypes, option.value] : selectedProjectTypes.filter((type) => type !== option.value), { shouldDirty: true, shouldValidate: true })} className="h-4 w-4 accent-[#f06445] focus-visible:outline-2 focus-visible:outline-[#f06445]"/>{option.label}</label>)}</div></fieldset>;
  const formBody = tab === 'Overview' ? <div className="grid gap-5 sm:grid-cols-2"><TextField register={register} name="name" title="Project title" placeholder="Portfolio CMS" error={errors.name} /><TextField register={register} name="slug" title="URL slug" placeholder="portfolio-cms" error={errors.slug} /><Area register={register} name="summary" title="Short description / summary" placeholder="What does this project do?" error={errors.summary} /><TextField register={register} name="category" title="Category" placeholder="Productivity" error={errors.category} /><TextField register={register} name="role" title="My role" placeholder="Senior full-stack engineer" error={errors.role} /><TextField register={register} name="client" title="Client / organisation" error={errors.client} /><TextField register={register} name="year" title="Project year" type="number" error={errors.year} /><TextField register={register} name="duration" title="Duration" placeholder="3 months" error={errors.duration} /><TextField register={register} name="startedAt" title="Start date" type="date" error={errors.startedAt} /><TextField register={register} name="completedAt" title="Completion date" type="date" error={errors.completedAt} /><Area register={register} name="description" title="Full project description" placeholder="Tell the story of the project." wide error={errors.description} /></div> : tab === 'Media' ? <div className="grid gap-5"><label className={label}>Cover image<div className="mt-2 flex gap-2"><input {...register('coverImage.url')} className={`${field} mt-0`} placeholder="https://…" /><CloudinaryUploadButton onUploaded={(url) => setValue('coverImage.url', url, { shouldDirty: true, shouldValidate: true })} /></div><input {...register('coverImage.alt')} className={field} placeholder="Required cover image alt text" />{watched.coverImage?.url && <Image src={watched.coverImage.url} alt={watched.coverImage.alt || 'Cover preview'} width={1200} height={675} className="mt-3 aspect-video w-full object-cover" />}</label>{gallery.fields.map((entry, index) => <div className="grid gap-2 border border-white/10 p-3 sm:grid-cols-2" key={entry.id}><input {...register(`gallery.${index}.url`)} className={field} placeholder="Gallery image URL" /><input {...register(`gallery.${index}.alt`)} className={field} placeholder="Image alt text" /><input {...register(`gallery.${index}.caption`)} className={field} placeholder="Optional caption" /><div className="flex items-center justify-between"><CloudinaryUploadButton onUploaded={(url) => setValue(`gallery.${index}.url`, url, { shouldDirty: true, shouldValidate: true })} /><button type="button" className="text-xs text-red-300" onClick={() => gallery.remove(index)}>Remove image</button></div></div>)}<button type="button" className="text-left text-xs font-bold text-[#f06445]" onClick={() => gallery.append(emptyImage())}>+ Add gallery image</button></div> : tab === 'Technology Stack' ? <div className="grid gap-5 sm:grid-cols-2">{addItems('Technologies', 'technologies', technologies, 'Next.js')}{addItems('Libraries & frameworks', 'libraries', libraries, 'React Hook Form')}{addItems('Frontend', 'frontend', stacks.frontend, 'Next.js')}{addItems('Backend', 'backend', stacks.backend, 'NestJS')}{addItems('Database', 'database', stacks.database, 'MongoDB')}{addItems('AI / Machine Learning', 'aiMl', stacks.aiMl, 'OpenAI')}{addItems('Infrastructure / Deployment', 'infrastructure', stacks.infrastructure, 'Docker')}{addItems('Development tools', 'tools', stacks.tools, 'Git')}</div> : tab === 'Links' ? <div className="grid gap-4">{links.fields.map((entry, index) => <div className="grid gap-2 border border-white/10 p-3 sm:grid-cols-[1fr_1fr_180px_auto]" key={entry.id}><input {...register(`links.${index}.label`)} className={field} placeholder="Label" /><input {...register(`links.${index}.url`)} className={field} placeholder="https://…" /><select {...register(`links.${index}.type`)} className={field}><option value="live-demo">Live Demo</option><option value="github">GitHub Repository</option><option value="frontend-repository">Frontend Repository</option><option value="backend-repository">Backend Repository</option><option value="documentation">Documentation</option><option value="demo-video">Demo Video</option><option value="api-documentation">API Documentation</option><option value="other">Other</option></select><button type="button" className="text-xs text-red-300" onClick={() => links.remove(index)}>Remove</button></div>)}<button type="button" className="text-left text-xs font-bold text-[#f06445]" onClick={() => links.append({ label: '', url: '', type: 'other' })}>+ Add link</button><Area register={register} name="githubUrls" title="Legacy GitHub URLs" placeholder="One URL per line" wide /><TextField register={register} name="liveUrl" title="Legacy live URL" type="url" error={errors.liveUrl} /><TextField register={register} name="repositoryUrl" title="Legacy repository URL" type="url" error={errors.repositoryUrl} /><TextField register={register} name="caseStudyUrl" title="Legacy case study URL" type="url" error={errors.caseStudyUrl} /></div> : tab === 'Problem & Solution' ? <div className="grid gap-5 sm:grid-cols-2"><Area register={register} name="problemSolution.problemStatement" title="Problem statement" placeholder="What problem existed?" /><Area register={register} name="problemSolution.proposedSolution" title="Proposed solution" placeholder="How did you solve it?" /><Area register={register} name="problemSolution.targetAudience" title="Target audience" placeholder="Who is this for?" /><Area register={register} name="problemSolution.whyBuilt" title="Why I built this project" placeholder="Motivation and context" /></div> : tab === 'Features' ? <div className="grid gap-4">{features.fields.map((entry, index) => <div className="grid gap-2 border border-white/10 p-3 sm:grid-cols-2" key={entry.id}><input {...register(`featureDetails.${index}.title`)} className={field} placeholder="Feature title" /><input {...register(`featureDetails.${index}.icon`)} className={field} placeholder="Optional icon identifier" /><textarea {...register(`featureDetails.${index}.description`)} className={`${field} sm:col-span-2`} placeholder="Short feature description" /><button type="button" className="text-left text-xs text-red-300" onClick={() => features.remove(index)}>Remove feature</button></div>)}<button type="button" className="text-left text-xs font-bold text-[#f06445]" onClick={() => features.append({ title: '', description: '', icon: '' })}>+ Add feature</button></div> : tab === 'Architecture' ? <div className="grid gap-5 sm:grid-cols-2"><Area register={register} name="architecture.overview" title="Architecture overview" placeholder="Describe the system at a high level." wide /><label className={`${label} sm:col-span-2`}>Architecture diagram<div className="mt-2 flex gap-2"><input {...register('architecture.diagramUrl')} className={`${field} mt-0`} placeholder="https://…" /><CloudinaryUploadButton onUploaded={(url) => setValue('architecture.diagramUrl', url, { shouldDirty: true, shouldValidate: true })} /></div><input {...register('architecture.diagramAlt')} className={field} placeholder="Diagram alt text" /></label><Area register={register} name="architecture.frontend" title="Frontend architecture" /><Area register={register} name="architecture.backend" title="Backend architecture" /><Area register={register} name="architecture.database" title="Database architecture" /><Area register={register} name="architecture.integrations" title="External services and integrations" /><Area register={register} name="architecture.decisions" title="Important technical decisions" wide /></div> : tab === 'Challenges' ? <div className="grid gap-4">{challenges.fields.map((entry, index) => <div className="grid gap-2 border border-white/10 p-3" key={entry.id}><input {...register(`challengeDetails.${index}.title`)} className={field} placeholder="Challenge title" /><textarea {...register(`challengeDetails.${index}.problem`)} className={field} placeholder="Problem encountered" /><textarea {...register(`challengeDetails.${index}.solution`)} className={field} placeholder="How I solved it" /><textarea {...register(`challengeDetails.${index}.technicalExplanation`)} className={field} placeholder="Optional technical explanation" /><button type="button" className="text-left text-xs text-red-300" onClick={() => challenges.remove(index)}>Remove challenge</button></div>)}<button type="button" className="text-left text-xs font-bold text-[#f06445]" onClick={() => challenges.append({ title: '', problem: '', solution: '', technicalExplanation: '' })}>+ Add challenge</button></div> : tab === 'Results & Learnings' ? <div className="grid gap-5 sm:grid-cols-2"><Area register={register} name="projectOutcomes" title="Project outcomes" placeholder="What changed because this project existed?" /><Area register={register} name="achievements" title="Achievements" placeholder="Awards, milestones, adoption, or notable delivery results." /><Area register={register} name="lessonsLearned" title="Lessons learned" placeholder="What would you carry into the next project?" wide /><div className="sm:col-span-2"><p className={label}>Measured metrics (optional)</p>{metrics.fields.map((entry, index) => <div className="mt-2 grid gap-2 border border-white/10 p-3 sm:grid-cols-3" key={entry.id}><input {...register(`metrics.${index}.label`)} className={field} placeholder="Metric name" /><input {...register(`metrics.${index}.value`)} className={field} placeholder="Metric value" /><input {...register(`metrics.${index}.description`)} className={field} placeholder="Description" /><button type="button" className="text-left text-xs text-red-300" onClick={() => metrics.remove(index)}>Remove metric</button></div>)}<button type="button" className="mt-3 text-xs font-bold text-[#f06445]" onClick={() => metrics.append({ label: '', value: '', description: '' })}>+ Add metric</button></div></div> : tab === 'Future Improvements' ? <div className="grid gap-4">{improvements.fields.map((entry, index) => <div className="grid gap-2 border border-white/10 p-3 sm:grid-cols-[1fr_160px]" key={entry.id}><input {...register(`futureImprovements.${index}.title`)} className={field} placeholder="Improvement title" /><select {...register(`futureImprovements.${index}.priority`)} className={field}><option value="low">Low priority</option><option value="medium">Medium priority</option><option value="high">High priority</option></select><textarea {...register(`futureImprovements.${index}.description`)} className={`${field} sm:col-span-2`} placeholder="Description" /><button type="button" className="text-left text-xs text-red-300" onClick={() => improvements.remove(index)}>Remove improvement</button></div>)}<button type="button" className="text-left text-xs font-bold text-[#f06445]" onClick={() => improvements.append({ title: '', description: '', priority: 'medium' })}>+ Add improvement</button></div> : <div className="grid gap-5 sm:grid-cols-2"><label className={label}>Development status<select {...register('status')} className={field}><option value="in-progress">In Progress</option><option value="completed">Completed</option><option value="archived">Archived</option></select></label><label className={label}>Publication status<select {...register('publicationStatus')} className={field}><option value="draft">Draft</option><option value="published">Published</option></select></label><label className={`${label} flex items-center gap-3 pt-7`}><input {...register('featured')} type="checkbox" className="h-4 w-4 accent-[#f06445]" /> Featured project</label><p className="sm:col-span-2 text-xs text-[#9c9b98]">Draft projects are saved in admin but excluded from the public portfolio.</p></div>;
  return <div>
    <header className="mb-8"><p className="mb-2 font-mono text-[10px] uppercase tracking-[.16em] text-[#f06445]">Content management</p><h1 className="text-3xl font-black sm:text-4xl">Projects<span className="text-[#f06445]">.</span></h1><p className="mt-2 text-sm text-[#9c9b98]">Create reusable portfolio projects and technical case studies without changing code.</p></header>
    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(320px,.55fr)]">
      <form key={editorRevision} ref={formRef} onSubmit={handleSubmit(submitProject, handleInvalid)} noValidate className="min-w-0 border border-white/10 bg-[#1e1e1e] p-5 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-bold">{editing ? 'Edit project' : 'New project'}</h2>{editing && <AdminButton type="button" variant="secondary" disabled={isSubmitting || saving} onClick={cancel}>New project</AdminButton>}</div>
        <ValidationSummary issues={validationIssues} onNavigate={focusIssue} />
        <div role="tablist" aria-label="Project sections" className="mb-6 mt-4 flex gap-2 overflow-x-auto border-b border-white/10 pb-3">{tabs.map((entry, index) => <button type="button" role="tab" id={`project-tab-${index}`} aria-controls="project-editor-panel" aria-selected={tab === entry} tabIndex={tab === entry ? 0 : -1} ref={(element) => { tabRefs.current[index] = element; }} key={entry} onClick={() => setTab(entry)} onKeyDown={(event) => {
          const direction = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : event.key === 'Home' ? -tabs.length : event.key === 'End' ? tabs.length : 0;
          if (!direction) return;
          event.preventDefault();
          const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + direction + tabs.length) % tabs.length;
          setTab(tabs[nextIndex]);
          tabRefs.current[nextIndex]?.focus();
        }} className={`shrink-0 px-3 py-2 text-[10px] font-bold uppercase tracking-wider focus-visible:outline-2 focus-visible:outline-[#f06445] ${tab === entry ? 'bg-[#f06445] text-white' : 'text-[#9c9b98] hover:text-white'}`}>{entry}</button>)}</div>
        <div id="project-editor-panel" role="tabpanel" aria-labelledby={`project-tab-${tabs.indexOf(tab)}`} tabIndex={0}>{tab === 'Overview' && projectTypeSelector}{formBody}</div>
        <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-5"><AdminButton type="submit" busy={isSubmitting || saving}>{isSubmitting || saving ? 'Saving…' : editing ? 'Save changes' : 'Create project'}</AdminButton><span role="status" aria-live="polite" className="self-center text-xs text-[#f06445]">{notice}</span></div>
      </form>

      <section aria-labelledby="project-list-title" className="min-w-0 border border-white/10 bg-[#1e1e1e] p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h2 id="project-list-title" className="text-lg font-bold">Projects <span className="text-xs font-normal text-[#9c9b98]">({visible.length})</span></h2>{selectedProjects.length > 0 && <AdminButton type="button" variant="danger" onClick={() => setDeleteTarget('bulk')}>Delete selected ({selectedProjects.length})</AdminButton>}</div>
        <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_150px]">
          <label htmlFor="project-search" className="sr-only">Search projects by name or category</label><input id="project-search" className={`${field} mt-0`} placeholder="Search by name or category…" value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} />
          <label htmlFor="project-filter" className="sr-only">Filter projects by status</label><select id="project-filter" className={`${field} mt-0`} value={filter} onChange={(event) => { setFilter(event.target.value); setPage(1); }}><option value="all">All projects</option><option value="draft">Draft</option><option value="published">Published</option><option value="completed">Completed</option><option value="in-progress">In Progress</option></select>
          <label htmlFor="project-sort" className="sr-only">Sort projects</label><select id="project-sort" className={`${field} mt-0`} value={sortBy} onChange={(event) => setSortBy(event.target.value as 'name' | 'year')}><option value="name">Sort by name</option><option value="year">Sort by year</option></select>
          <label htmlFor="project-sort-order" className="sr-only">Sort direction</label><select id="project-sort-order" className={`${field} mt-0`} value={sortOrder} onChange={(event) => setSortOrder(event.target.value as 'asc' | 'desc')}><option value="asc">Ascending</option><option value="desc">Descending</option></select>
        </div>
        {projectsError && <div role="alert" className="mt-4 border border-red-400/30 bg-red-400/5 p-3 text-sm text-red-200"><p>{projectsError}</p><AdminButton type="button" variant="secondary" className="mt-3" onClick={() => void load()}>Retry</AdminButton></div>}
        {loadingProjects ? <AdminSkeleton rows={5} className="mt-5" /> : visible.length === 0 ? <div className="py-10 text-center"><p className="text-sm font-semibold">{search || filter !== 'all' ? 'No matching projects' : 'No projects yet'}</p><p className="mt-2 text-sm text-[#9c9b98]">{search || filter !== 'all' ? 'Adjust your search or filter.' : 'Create the first project using the form.'}</p></div> : <>
          <div className="mt-4 flex items-center gap-3 border-y border-white/10 py-2 text-xs text-[#9c9b98]"><input type="checkbox" aria-label="Select projects on this page" checked={allPageSelected} onChange={(event) => setSelectedProjects((current) => event.target.checked ? [...new Set([...current, ...pageProjects.map((project) => project.id)])] : current.filter((id) => !pageProjects.some((project) => project.id === id)))} className="h-4 w-4 accent-[#f06445] focus-visible:outline-2 focus-visible:outline-[#f06445]" />Select page</div>
          <ul className="divide-y divide-white/10">{pageProjects.map((project) => <li className="flex items-start gap-3 py-4" key={project.id}><input type="checkbox" aria-label={`Select ${project.name}`} checked={selectedProjects.includes(project.id)} onChange={(event) => setSelectedProjects((current) => event.target.checked ? [...current, project.id] : current.filter((id) => id !== project.id))} className="mt-1 h-4 w-4 shrink-0 accent-[#f06445] focus-visible:outline-2 focus-visible:outline-[#f06445]" /><div className="min-w-0 flex-1"><p className="wrap-break-word text-sm font-semibold">{project.name}</p><p className="mt-1 wrap-break-word text-xs text-[#9c9b98]">{project.category || 'Uncategorised'}{project.projectTypes?.length ? ` · ${project.projectTypes.map((type) => projectTypeOptions.find((option) => option.value === type)?.label ?? type).join(', ')}` : ''} · {project.status || 'completed'} · {project.publicationStatus || 'published'}</p></div><div className="flex shrink-0 flex-col gap-2 sm:flex-row"><AdminButton type="button" variant="secondary" className="min-h-9 px-3" onClick={() => edit(project)}>Edit</AdminButton><AdminButton type="button" variant="danger" className="min-h-9 px-3" onClick={() => remove(project.id)}>Delete</AdminButton></div></li>)}</ul>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-[#9c9b98]"><span>Page {page} of {pageCount}</span><div className="flex gap-2"><AdminButton type="button" variant="secondary" disabled={page <= 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>Previous</AdminButton><AdminButton type="button" variant="secondary" disabled={page >= pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))}>Next</AdminButton></div></div>
        </>}
      </section>
    </div>
    <ConfirmDialog id="project-delete-confirm" open={deleteTarget !== null} title={deleteTarget === 'bulk' ? `Delete ${selectedProjects.length} projects?` : 'Delete this project?'} description={deleteTarget === 'bulk' ? 'This permanently deletes the selected projects. The operation may partially succeed if the server rejects individual deletions.' : 'This permanently deletes the project and cannot be undone.'} confirmLabel={deleteTarget === 'bulk' ? 'Delete selected' : 'Delete project'} danger busy={deleting} onCancel={() => { if (!deleting) setDeleteTarget(null); }} onConfirm={() => void confirmDelete()} />
    <ConfirmDialog id="project-switch-confirm" open={pendingEdit !== null} title="Discard the current project draft?" description={pendingEdit ? `Your unsaved changes will be replaced by “${pendingEdit.name}”.` : ''} confirmLabel="Discard and edit" danger onCancel={() => setPendingEdit(null)} onConfirm={confirmEdit} />
    <ConfirmDialog id="project-publish-confirm" open={pendingPublish !== null} title="Publish this project now?" description="This makes the project visible on your public portfolio as soon as the server confirms the change." confirmLabel="Publish now" busy={isSubmitting || saving} onCancel={() => setPendingPublish(null)} onConfirm={() => void confirmPublish()} />
  </div>;
}
