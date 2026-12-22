'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { apiRequest } from '@/lib/api/client';
import { SOCIAL_ICON_PRESETS } from '@/components/social/SocialIcon';
import { CloudinaryUploadButton } from './CloudinaryUploadButton';
import { AdminButton, AdminSkeleton, ConfirmDialog, FieldError, ValidationSummary, useAdminToast, useUnsavedChanges, type ValidationIssue } from './Feedback';

const fields: Record<string, string[]> = {
  skills: ['name', 'category', 'description', 'icon', 'proficiency', 'order', 'visible'],
  experience: ['company', 'position', 'employmentType', 'location', 'startDate', 'endDate', 'currentlyWorking', 'description', 'responsibilities', 'technologies', 'order', 'published'],
  education: ['institution', 'degree', 'fieldOfStudy', 'startDate', 'endDate', 'grade', 'description', 'order', 'published'],
  certificates: ['title', 'issuingOrganization', 'issueDate', 'expirationDate', 'credentialId', 'verificationUrl', 'description', 'assetUrl', 'order', 'published'],
  achievements: ['title', 'description', 'date', 'organization', 'imageUrl', 'order', 'published'],
  services: ['title', 'description', 'icon', 'features', 'order', 'visible'],
  testimonials: ['clientName', 'designation', 'company', 'content', 'profileImage', 'rating', 'visible'],
  'social-links': ['platform', 'label', 'url', 'icon', 'enabled', 'order'],
  profile: ['fullName', 'professionalTitle', 'shortIntroduction', 'biography', 'profileImage', 'resumeUrl', 'email', 'contactNumber', 'location', 'availabilityStatus', 'heroContent', 'aboutContent'],
  contact: ['headline', 'intro', 'email', 'linkedin', 'whatsapp', 'currentlyWorking', 'currentCompany', 'currentRole', 'currentPackage', 'availabilityMessage', 'visible'],
  settings: ['websiteTitle', 'websiteDescription', 'seoTitle', 'seoDescription', 'openGraphImage', 'contactEmail', 'resumeUrl', 'footerContent', 'copyrightText', 'maintenanceMode'],
};

const requiredFields: Record<string, string[]> = {
  skills: ['name'], experience: ['company', 'position'], education: ['institution', 'degree'],
  certificates: ['title', 'issuingOrganization'], achievements: ['title'], services: ['title'],
  testimonials: ['clientName', 'content'], 'social-links': ['platform', 'url'], profile: ['fullName'],
  contact: ['headline'], settings: ['websiteTitle'],
};
const statusFields: Record<string, { label: string; activeLabel: string; inactiveLabel: string }> = {
  skills: { label: 'Visibility', activeLabel: 'Visible', inactiveLabel: 'Hidden' },
  experience: { label: 'Publication', activeLabel: 'Published', inactiveLabel: 'Draft' },
  education: { label: 'Publication', activeLabel: 'Published', inactiveLabel: 'Draft' },
  certificates: { label: 'Publication', activeLabel: 'Published', inactiveLabel: 'Draft' },
  achievements: { label: 'Publication', activeLabel: 'Published', inactiveLabel: 'Draft' },
  services: { label: 'Visibility', activeLabel: 'Visible', inactiveLabel: 'Hidden' },
  testimonials: { label: 'Visibility', activeLabel: 'Visible', inactiveLabel: 'Hidden' },
  'social-links': { label: 'Status', activeLabel: 'Enabled', inactiveLabel: 'Disabled' },
  contact: { label: 'Visibility', activeLabel: 'Visible', inactiveLabel: 'Hidden' },
};
const multilineFields = ['description', 'biography', 'content', 'shortIntroduction', 'heroContent', 'aboutContent', 'footerContent', 'intro', 'availabilityMessage', 'responsibilities', 'technologies', 'features'];
const booleanFields = ['published', 'visible', 'enabled', 'currentlyWorking', 'maintenanceMode'];
const uploadFields: Record<string, { accept: string; helper: string }> = {
  assetUrl: { accept: 'image/*,application/pdf', helper: 'Upload a certificate image (JPG, PNG, WEBP) or PDF up to 10MB, or paste a URL.' },
  imageUrl: { accept: 'image/*', helper: 'Upload an image (JPG, PNG, WEBP, GIF) up to 10MB, or paste a URL.' },
  icon: { accept: 'image/*', helper: 'Upload an icon image (JPG, PNG, WEBP, GIF) up to 10MB, or paste an icon URL.' },
  profileImage: { accept: 'image/*', helper: 'Upload a profile image up to 10MB, or paste a URL.' },
  resumeUrl: { accept: 'image/*,application/pdf', helper: 'Upload a resume PDF or image up to 10MB, or paste a URL.' },
  openGraphImage: { accept: 'image/*', helper: 'Upload an Open Graph image up to 10MB, or paste a URL.' },
};
const pretty = (value: string) => value.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/^./, (letter) => letter.toUpperCase());
type RecordValue = Record<string, unknown> & { id: string };
type ListResponse = { items: RecordValue[]; page: number; limit: number; total: number; pages: number };

function inputType(name: string) {
  if (name.toLowerCase().includes('date')) return 'date';
  if (['order', 'rating', 'proficiency'].includes(name)) return 'number';
  if (name.toLowerCase().includes('url') || name === 'url' || name === 'linkedin') return 'url';
  if (name.toLowerCase().includes('email')) return 'email';
  return 'text';
}

function displayValue(value: unknown) {
  if (value === undefined || value === null || value === '') return 'Not set';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (Array.isArray(value)) return value.join(', ');
  return String(value);
}

function validateField(type: string, name: string, value: unknown): string {
  const text = String(value ?? '').trim();
  if (requiredFields[type]?.includes(name) && !text) return `${pretty(name)} is required.`;
  if (text && inputType(name) === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) return 'Enter a valid email address.';
  if (text && inputType(name) === 'url') {
    try { new URL(text); } catch { return 'Enter a valid URL including https://.'; }
  }
  if (text && inputType(name) === 'number' && !Number.isFinite(Number(text))) return 'Enter a valid number.';
  return '';
}

export function ContentManager({ type }: { type: string }) {
  const notify = useAdminToast();
  const formRef = useRef<HTMLFormElement>(null);
  const names = fields[type] ?? ['title', 'description', 'order', 'published'];
  const required = requiredFields[type] ?? ['title'];
  const status = statusFields[type];
  const [items, setItems] = useState<RecordValue[]>([]);
  const [draft, setDraft] = useState<Record<string, unknown>>(() => type === 'contact' ? { visible: true } : {});
  const [editing, setEditing] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [busy, setBusy] = useState(false);
  const [pendingPublish, setPendingPublish] = useState(false);
  const publishConfirmed = useRef(false);
  const [deleting, setDeleting] = useState(false);
  const [validation, setValidation] = useState<Record<string, string>>({});
  const [dirty, setDirty] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [confirm, setConfirm] = useState<'delete' | 'bulk' | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  useUnsavedChanges(dirty);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setLoadError('');
      const query = new URLSearchParams({ page: String(page), limit: '20' });
      if (search.trim()) query.set('search', search.trim());
      if (statusFilter !== 'all') query.set('status', statusFilter);
      if (sortBy !== 'default') {
        query.set('sortBy', sortBy);
        query.set('sortOrder', sortOrder);
      }
      try {
        const result = await apiRequest<ListResponse>(`/api/admin/content/${type}?${query}`, { signal: controller.signal });
        setItems(result.items);
        setPages(Math.max(1, result.pages));
        setTotal(result.total);
        setSelected([]);
      } catch (error) {
        if (controller.signal.aborted) return;
        setLoadError(error instanceof Error ? error.message : 'Unable to load entries. Try again.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, search ? 250 : 0);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [type, search, statusFilter, sortBy, sortOrder, page]);

  const resetDraft = (force = false) => {
    if (dirty && !force && !window.confirm('Discard your unsaved content changes?')) return;
    setDraft(type === 'contact' ? { visible: true } : {});
    setEditing(null);
    setValidation({});
    setDirty(false);
  };

  const updateDraft = (name: string, value: unknown) => {
    setDraft((current) => ({ ...current, [name]: value }));
    setDirty(true);
    setValidation((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  };

  const issues: ValidationIssue[] = Object.entries(validation).map(([name, message]) => ({ id: `content-${name}`, label: pretty(name), message }));

  const refreshList = async () => {
    const query = new URLSearchParams({ page: String(page), limit: '20' });
    if (search.trim()) query.set('search', search.trim());
    if (statusFilter !== 'all') query.set('status', statusFilter);
    if (sortBy !== 'default') { query.set('sortBy', sortBy); query.set('sortOrder', sortOrder); }
    try {
      const result = await apiRequest<ListResponse>(`/api/admin/content/${type}?${query}`);
      if (page > result.pages && result.pages > 0) { setPage(result.pages); return; }
      setItems(result.items);
      setPages(Math.max(1, result.pages));
      setTotal(result.total);
      setLoadError('');
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : 'Unable to refresh entries.');
    }
  };

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors: Record<string, string> = {};
    for (const name of names) {
      const message = validateField(type, name, draft[name]);
      if (message) errors[name] = message;
    }
    setValidation(errors);
    const firstInvalid = Object.keys(errors)[0];
    if (firstInvalid) {
      const control = formRef.current?.querySelector<HTMLElement>(`#content-${CSS.escape(firstInvalid)}`);
      control?.focus();
      control?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const statusKey = type === 'social-links' ? 'enabled' : ['skills', 'services', 'testimonials', 'contact'].includes(type) ? 'visible' : ['experience', 'education', 'certificates', 'achievements'].includes(type) ? 'published' : null;
    const currentItem = editing ? items.find((item) => item.id === editing) : undefined;
    if (statusKey && (draft[statusKey] === true || draft[statusKey] === 'true') && currentItem?.[statusKey] !== true && !publishConfirmed.current) {
      setPendingPublish(true);
      return;
    }
    publishConfirmed.current = false;

    setBusy(true);
    const payload = Object.fromEntries(Object.entries(draft).map(([key, value]) => {
      if (['order', 'rating', 'proficiency'].includes(key) && value !== '') return [key, Number(value)];
      if (booleanFields.includes(key)) return [key, value === true || value === 'true'];
      if (['features', 'responsibilities'].includes(key) && typeof value === 'string') return [key, value.split(/\r?\n/).map((part) => part.trim()).filter(Boolean)];
      if (key === 'technologies' && typeof value === 'string') return [key, value.split(/[\r\n,]+/).map((part) => part.trim()).filter(Boolean)];
      return [key, value];
    }));
    try {
      await apiRequest(editing ? `/api/admin/content/${type}/${editing}` : `/api/admin/content/${type}`, { method: editing ? 'PATCH' : 'POST', body: JSON.stringify(payload) });
      notify(`${pretty(type)} ${editing ? 'updated' : 'created'} successfully.`);
      resetDraft(true);
      setPage(1);
      setSearch('');
      if (page === 1 && search === '') await refreshList();
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Unable to save this entry. Your changes are still here.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const edit = (item: RecordValue) => {
    if (dirty && !window.confirm('Discard your unsaved changes and edit this entry instead?')) return;
    setEditing(item.id);
    setDraft(Object.fromEntries(Object.entries(item).filter(([key]) => key !== 'id' && key !== '_id').map(([key, value]) => [key, Array.isArray(value) ? value.join(['features', 'responsibilities'].includes(key) ? '\n' : ', ') : value])));
    setValidation({});
    setDirty(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    formRef.current?.querySelector<HTMLElement>('input, textarea')?.focus({ preventScroll: true });
  };

  const removeSelected = async () => {
    const ids = confirm === 'bulk' ? selected : confirmId ? [confirmId] : [];
    if (!ids.length) return;
    setDeleting(true);
    const results = await Promise.allSettled(ids.map((id) => apiRequest(`/api/admin/content/${type}/${id}`, { method: 'DELETE' })));
    const succeeded = results.filter((result) => result.status === 'fulfilled').length;
    const failed = results.length - succeeded;
    if (failed === 0) notify(succeeded === 1 ? 'Entry deleted.' : `${succeeded} entries deleted.`);
    else notify(`${succeeded} deleted; ${failed} could not be deleted. Refresh and retry the remaining entries.`, 'error');
    setSelected([]);
    setConfirm(null);
    setConfirmId(null);
    setDeleting(false);
    await refreshList();
  };

  const allSelected = items.length > 0 && items.every((item) => selected.includes(item.id));
  const titleField = (item: RecordValue) => String(item.headline ?? item.title ?? item.name ?? item.fullName ?? item.company ?? item.platform ?? item.institution ?? item.clientName ?? 'Untitled entry');
  const firstItem = (item: RecordValue) => names.find((name) => !booleanFields.includes(name) && item[name] !== undefined && item[name] !== '') ?? names[0];

  return <div>
    <header className="mb-8">
      <p className="mb-2 font-mono text-[10px] uppercase tracking-[.16em] text-[#f06445]">Content management</p>
      <h1 className="text-3xl font-black sm:text-4xl">{pretty(type)}<span className="text-[#f06445]">.</span></h1>
      <p className="mt-2 text-sm text-[#9c9b98]">Create, update, publish, and reorder this section from the database.</p>
    </header>

    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(340px,.65fr)]">
      <form ref={formRef} onSubmit={save} noValidate className="grid gap-4 border border-white/10 bg-[#1e1e1e] p-5 sm:grid-cols-2 sm:p-6">
        <div className="sm:col-span-2"><ValidationSummary issues={issues} onNavigate={(issue) => formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(issue.id)}`)?.focus()} /></div>
        {names.map((name) => {
          const id = `content-${name}`;
          const error = validation[name];
          const uploadConfig = uploadFields[name];
          const span = multilineFields.includes(name) || uploadConfig ? 'sm:col-span-2' : '';
          const descriptionId = error ? `${id}-error` : undefined;
          const currentUrl = typeof draft[name] === 'string' ? draft[name].trim() : '';
          const hasValidUrl = /^https?:\/\/.+|^\//.test(currentUrl);
          return <div key={name} className={`${span} min-w-0`}>
            {booleanFields.includes(name) ? <label htmlFor={id} className="flex min-h-11 items-center gap-3 text-xs font-semibold text-[#d0cdc7]">
              <input id={id} type="checkbox" checked={draft[name] === true || draft[name] === 'true'} onChange={(event) => updateDraft(name, event.target.checked)} aria-invalid={Boolean(error)} aria-describedby={descriptionId} className="h-4 w-4 accent-[#f06445] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445]" />
              {pretty(name)}{required.includes(name) ? <span className="text-red-300" aria-label="required">*</span> : <span className="text-[#77746f]">(optional)</span>}
            </label> : <>
              <label htmlFor={id} className="text-[10px] font-bold uppercase tracking-wider text-[#c5c2bc]">{pretty(name)}{required.includes(name) ? <span className="ml-1 text-red-300" aria-label="required">*</span> : <span className="ml-2 font-normal normal-case tracking-normal text-[#77746f]">Optional</span>}</label>
              {multilineFields.includes(name) ? (
                <>
                  <textarea id={id} className="mt-2 min-h-28 w-full border border-white/10 bg-[#292929] p-3 text-sm text-white outline-none focus-visible:outline-2 focus-visible:outline-[#f06445] aria-invalid:border-red-400" value={String(draft[name] ?? '')} onChange={(event) => updateDraft(name, event.target.value)} aria-invalid={Boolean(error)} aria-describedby={descriptionId} />
                  {['features', 'responsibilities'].includes(name) && (
                    <p className="mt-1.5 text-xs text-[#9c9b98]">Press Enter for each new point.</p>
                  )}
                </>
              ) : <input id={id} className="mt-2 min-h-11 w-full border border-white/10 bg-[#292929] p-3 text-sm text-white outline-none focus-visible:outline-2 focus-visible:outline-[#f06445] aria-invalid:border-red-400" type={inputType(name)} value={String(draft[name] ?? '')} onChange={(event) => updateDraft(name, event.target.value)} aria-invalid={Boolean(error)} aria-describedby={descriptionId} />}
              {uploadConfig && (
                <div className="mt-3 flex flex-col gap-2 border border-white/10 bg-[#242423] p-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <CloudinaryUploadButton
                      accept={uploadConfig.accept}
                      onUploaded={(url) => updateDraft(name, url)}
                    />
                    {hasValidUrl && (
                      <a
                        href={currentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-[#f06445] underline underline-offset-4 hover:text-[#ff795a]"
                      >
                        Preview uploaded file ↗
                      </a>
                    )}
                  </div>
                  <p className="m-0 text-xs text-[#9c9b98]">{uploadConfig.helper}</p>
                  {type === 'social-links' && name === 'icon' && (
                    <div className="mt-2 border-t border-white/10 pt-3">
                      <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#c5c2bc]">
                        Or choose a default icon
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {SOCIAL_ICON_PRESETS.map(({ key, label, Icon }) => {
                          const isSelected = currentUrl.toLowerCase() === key;
                          return (
                            <button
                              key={key}
                              type="button"
                              aria-pressed={isSelected}
                              title={label}
                              onClick={() => updateDraft(name, key)}
                              className={`inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1.5 text-[11px] transition-colors focus-visible:outline-2 focus-visible:outline-[#f06445] ${
                                isSelected
                                  ? 'border-[#f06445] bg-[#f06445] font-semibold text-[#171717]'
                                  : 'border-white/10 bg-[#1e1e1e] text-[#c5c2bc] hover:border-[#f06445]/60 hover:text-white'
                              }`}
                            >
                              <Icon size={13} aria-hidden="true" />
                              <span>{label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>}
            <FieldError id={descriptionId}>{error}</FieldError>
          </div>;
        })}
        <div className="flex flex-wrap gap-3 sm:col-span-2">
          <AdminButton type="submit" busy={busy}>{busy ? 'Saving…' : editing ? 'Save changes' : 'Create entry'}</AdminButton>
          {editing && <AdminButton type="button" variant="secondary" disabled={busy} onClick={() => resetDraft()}>Cancel editing</AdminButton>}
        </div>
      </form>

      <section aria-labelledby="content-list-title" className="min-w-0 border border-white/10 bg-[#1e1e1e] p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3"><h2 id="content-list-title" className="text-lg font-bold">Entries <span className="text-xs font-normal text-[#9c9b98]">({total})</span></h2>{selected.length > 0 && <AdminButton type="button" variant="danger" onClick={() => setConfirm('bulk')}>Delete selected ({selected.length})</AdminButton>}</div>
        <div className="grid gap-2 sm:grid-cols-2">
          <form className="flex min-w-0 gap-2 sm:col-span-2" role="search" onSubmit={(event) => { event.preventDefault(); setPage(1); }}>
            <label htmlFor="content-search" className="sr-only">Search {pretty(type)}</label>
            <input id="content-search" className="min-h-11 min-w-0 flex-1 border border-white/10 bg-[#292929] p-3 text-sm text-white outline-none focus-visible:outline-2 focus-visible:outline-[#f06445]" placeholder="Search entries…" value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} />
            <AdminButton type="submit" variant="secondary">Search</AdminButton>
          </form>
          {status && <label className="text-xs text-[#9c9b98]">{status.label}<select className="mt-1 min-h-10 w-full border border-white/10 bg-[#292929] px-3 text-sm text-white focus-visible:outline-2 focus-visible:outline-[#f06445]" value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setPage(1); }}><option value="all">All</option><option value="active">{status.activeLabel}</option><option value="inactive">{status.inactiveLabel}</option></select></label>}
          <label className="text-xs text-[#9c9b98]">Sort by<select className="mt-1 min-h-10 w-full border border-white/10 bg-[#292929] px-3 text-sm text-white focus-visible:outline-2 focus-visible:outline-[#f06445]" value={sortBy} onChange={(event) => { setSortBy(event.target.value); setPage(1); }}><option value="default">Default order</option>{names.filter((name) => !booleanFields.includes(name) && !multilineFields.includes(name) && ['name', 'title', 'company', 'position', 'institution', 'degree', 'issueDate', 'date', 'organization', 'clientName', 'platform', 'label', 'category', 'rating', 'proficiency', 'order'].includes(name)).map((name) => <option key={name} value={name}>{pretty(name)}</option>)}</select></label>
          {sortBy !== 'default' && <label className="text-xs text-[#9c9b98]">Direction<select className="mt-1 min-h-10 w-full border border-white/10 bg-[#292929] px-3 text-sm text-white focus-visible:outline-2 focus-visible:outline-[#f06445]" value={sortOrder} onChange={(event) => setSortOrder(event.target.value as 'asc' | 'desc')}><option value="asc">Ascending</option><option value="desc">Descending</option></select></label>}
        </div>

        {loadError && <div className="mt-4 border border-red-400/30 bg-red-400/5 p-3 text-sm text-red-200" role="alert"><p>{loadError}</p><AdminButton type="button" variant="secondary" className="mt-3" onClick={() => void refreshList()}>Retry</AdminButton></div>}
        {loading ? <AdminSkeleton rows={5} className="mt-5" /> : !items.length ? <div className="py-10 text-center"><p className="text-sm font-semibold">{search || statusFilter !== 'all' ? 'No matching entries' : 'No entries yet'}</p><p className="mt-2 text-sm text-[#9c9b98]">{search || statusFilter !== 'all' ? 'Adjust your search or filters.' : 'Create the first entry using the form.'}</p></div> : <>
          <div className="mt-4 flex items-center gap-3 border-y border-white/10 py-2 text-xs text-[#9c9b98]"><input type="checkbox" aria-label="Select all entries on this page" checked={allSelected} onChange={(event) => setSelected(event.target.checked ? items.map((item) => item.id) : [])} className="h-4 w-4 accent-[#f06445] focus-visible:outline-2 focus-visible:outline-[#f06445]" /><span>Select page</span></div>
          <ul className="divide-y divide-white/10">{items.map((item) => {
            const title = titleField(item);
            const statusKey = type === 'social-links' ? 'enabled' : ['skills', 'services', 'testimonials', 'contact'].includes(type) ? 'visible' : 'published';
            const active = status ? item[statusKey] !== false : true;
            return <li className="flex items-start gap-3 py-4" key={item.id}>
              <input type="checkbox" aria-label={`Select ${title}`} checked={selected.includes(item.id)} onChange={(event) => setSelected((current) => event.target.checked ? [...current, item.id] : current.filter((id) => id !== item.id))} className="mt-1 h-4 w-4 shrink-0 accent-[#f06445] focus-visible:outline-2 focus-visible:outline-[#f06445]" />
              <div className="min-w-0 flex-1"><p className="wrap-break-word text-sm font-semibold">{title}</p><p className="mt-1 wrap-break-word text-xs text-[#9c9b98]">{pretty(firstItem(item))}: {displayValue(item[firstItem(item)])}</p><span className={`mt-2 inline-flex border px-2 py-1 text-[10px] ${active ? 'border-emerald-400/30 text-emerald-200' : 'border-white/15 text-[#9c9b98]'}`}>{status ? active ? status.activeLabel : status.inactiveLabel : 'Active'}</span></div>
              <div className="flex shrink-0 flex-col gap-2 sm:flex-row"><AdminButton type="button" variant="secondary" className="min-h-9 px-3" onClick={() => edit(item)}>Edit</AdminButton><AdminButton type="button" variant="danger" className="min-h-9 px-3" aria-label={`Delete ${title}`} onClick={() => { setConfirmId(item.id); setConfirm('delete'); }}>Delete</AdminButton></div>
            </li>;
          })}</ul>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-[#9c9b98]"><span>Page {page} of {pages}</span><div className="flex gap-2"><AdminButton type="button" variant="secondary" disabled={page <= 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>Previous</AdminButton><AdminButton type="button" variant="secondary" disabled={page >= pages} onClick={() => setPage((current) => Math.min(pages, current + 1))}>Next</AdminButton></div></div>
        </>}
      </section>
    </div>

    <ConfirmDialog id="content-delete-confirm" open={confirm !== null} title={confirm === 'bulk' ? `Delete ${selected.length} entries?` : 'Delete this entry?'} description={confirm === 'bulk' ? 'This permanently deletes the selected entries. The operation may partially succeed if the server rejects individual deletions.' : 'This permanently deletes the entry. This action cannot be undone.'} confirmLabel={confirm === 'bulk' ? 'Delete selected' : 'Delete entry'} danger busy={deleting} onCancel={() => { if (!deleting) { setConfirm(null); setConfirmId(null); } }} onConfirm={() => void removeSelected()} />
    <ConfirmDialog id="content-publish-confirm" open={pendingPublish} title="Make this content visible now?" description="This change will appear on the public portfolio as soon as the server confirms the save." confirmLabel="Make visible" busy={busy} onCancel={() => setPendingPublish(false)} onConfirm={() => { setPendingPublish(false); publishConfirmed.current = true; formRef.current?.requestSubmit(); }} />
  </div>;
}