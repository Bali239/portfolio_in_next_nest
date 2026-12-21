'use client';

import { createContext, useContext, useEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';

type ToastTone = 'success' | 'error' | 'info';
type ToastItem = { id: number; message: string; tone: ToastTone };
type ToastFunction = (message: string, tone?: ToastTone) => void;

const ToastContext = createContext<ToastFunction>(() => undefined);

export function AdminToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextId = useRef(0);

  const notify: ToastFunction = (message, tone = 'success') => {
    const id = ++nextId.current;
    setToasts((current) => [...current.slice(-2), { id, message, tone }]);
    window.setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), 6000);
  };

  return <ToastContext.Provider value={notify}>{children}<div className="fixed bottom-4 right-4 z-50 grid w-[min(24rem,calc(100vw-2rem))] gap-2" aria-live="polite" aria-relevant="additions text">{toasts.map((toast) => <div key={toast.id} role={toast.tone === 'error' ? 'alert' : 'status'} className={`flex items-start justify-between gap-4 border bg-[#1e1e1e] px-4 py-3 text-sm shadow-xl ${toast.tone === 'error' ? 'border-red-400/50 text-red-200' : toast.tone === 'success' ? 'border-emerald-400/40 text-emerald-200' : 'border-white/20 text-[#f4f2ee]'}`}><span>{toast.message}</span><button type="button" aria-label="Dismiss notification" className="shrink-0 text-xs text-[#9c9b98] hover:text-white focus-visible:outline-2 focus-visible:outline-[#f06445]" onClick={() => setToasts((current) => current.filter((item) => item.id !== toast.id))}>Dismiss</button></div>)}</div></ToastContext.Provider>;
}

export function useAdminToast() {
  return useContext(ToastContext);
}

export function useUnsavedChanges(isDirty: boolean) {
  useEffect(() => {
    if (!isDirty) return;
    const message = 'You have unsaved changes. Leave this page and discard them?';
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = message;
    };
    const handleNavigation = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest('a[href]');
      if (!(anchor instanceof HTMLAnchorElement) || anchor.target === '_blank') return;
      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname) return;
      if (!window.confirm(message)) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    document.addEventListener('click', handleNavigation, true);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      document.removeEventListener('click', handleNavigation, true);
    };
  }, [isDirty]);
}

export function AdminButton({ busy = false, variant = 'primary', className = '', children, disabled, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { busy?: boolean; variant?: 'primary' | 'secondary' | 'danger' }) {
  const variantClass = variant === 'primary' ? 'border border-[#f06445] bg-[#f06445] text-white hover:bg-[#ff7654]' : variant === 'danger' ? 'border border-red-400/50 text-red-200 hover:bg-red-400/10' : 'border border-white/15 text-[#f4f2ee] hover:border-white/40';
  return <button {...props} disabled={disabled || busy} aria-busy={busy || undefined} className={`inline-flex min-h-10 items-center justify-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445] disabled:cursor-not-allowed disabled:opacity-50 ${variantClass} ${className}`}>{busy && <span aria-hidden="true" className="h-3 w-3 animate-spin rounded-full border border-current border-r-transparent" />}{children}</button>;
}

export function FieldError({ id, children }: { id?: string; children?: ReactNode }) {
  if (!children) return null;
  return <p id={id} role="alert" className="mt-1 text-xs normal-case tracking-normal text-red-300">{children}</p>;
}

export type ValidationIssue = { id: string; label: string; message: string };

export function ValidationSummary({ issues, onNavigate }: { issues: ValidationIssue[]; onNavigate?: (issue: ValidationIssue) => void }) {
  if (!issues.length) return null;
  return <section aria-labelledby="validation-summary-title" role="alert" className="border border-red-400/40 bg-red-400/10 p-4 text-sm text-red-100">
    <h2 id="validation-summary-title" className="font-bold">Please correct {issues.length === 1 ? 'this field' : 'these fields'} before saving.</h2>
    <ul className="mt-2 list-inside list-disc space-y-1">{issues.map((issue) => <li key={`${issue.id}-${issue.message}`}><a href={`#${issue.id}`} className="underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-[#f06445]" onClick={onNavigate ? (event) => { event.preventDefault(); onNavigate(issue); } : undefined}>{issue.label}: {issue.message}</a></li>)}</ul>
  </section>;
}

export function AdminSkeleton({ rows = 4, className = '' }: { rows?: number; className?: string }) {
  return <div aria-label="Loading content" role="status" className={`animate-pulse space-y-3 ${className}`}><span className="sr-only">Loading content</span>{Array.from({ length: rows }, (_, index) => <div key={index} className="h-12 border border-white/5 bg-white/4" />)}</div>;
}

export function ConfirmDialog({ id = 'admin-confirm', open, title, description, confirmLabel = 'Confirm', danger = false, busy = false, onCancel, onConfirm }: { id?: string; open: boolean; title: string; description: string; confirmLabel?: string; danger?: boolean; busy?: boolean; onCancel: () => void; onConfirm: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return <dialog ref={dialogRef} aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`} onCancel={(event) => { event.preventDefault(); if (!busy) onCancel(); }} className="m-auto w-[min(30rem,calc(100vw-2rem))] border border-white/15 bg-[#1e1e1e] p-6 text-[#f4f2ee] shadow-2xl backdrop:bg-black/70">
    <h2 id={`${id}-title`} className="text-lg font-bold">{title}</h2>
    <p id={`${id}-description`} className="mt-2 text-sm leading-6 text-[#c5c2bc]">{description}</p>
    <div className="mt-6 flex justify-end gap-3"><AdminButton type="button" variant="secondary" disabled={busy} onClick={onCancel}>Cancel</AdminButton><AdminButton type="button" variant={danger ? 'danger' : 'primary'} busy={busy} onClick={onConfirm}>{busy ? 'Working…' : confirmLabel}</AdminButton></div>
  </dialog>;
}