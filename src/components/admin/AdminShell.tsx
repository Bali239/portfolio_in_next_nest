'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ApiError, apiRequest, clearAuthTokens, revokeAuthSession, storeAuthTokens } from '@/lib/api/client';
import { AdminSkeleton, AdminToastProvider } from './Feedback';

const links = [
  ['Overview', '/admin'],
  ['Projects', '/admin/projects'],
  ['Skills', '/admin/skills'],
  ['Experience', '/admin/experience'],
  ['Education', '/admin/education'],
  ['Certificates', '/admin/certificates'],
  ['Achievements', '/admin/achievements'],
  ['Services', '/admin/services'],
  ['Testimonials', '/admin/testimonials'],
  ['Profile', '/admin/profile'],
  ['Contact', '/admin/contact'],
  ['Social links', '/admin/social-links'],
  ['Settings', '/admin/settings'],
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<{ name?: string; email?: string; picture?: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const activeLink = links.find(([, href]) => href === '/admin' ? pathname === href : pathname === href || pathname.startsWith(`${href}/`));

  useEffect(() => {
    const params = new URLSearchParams(window.location.hash.slice(1));
    const access = params.get('access_token');
    const refresh = params.get('refresh_token');
    if (access && refresh) {
      storeAuthTokens(access, refresh);
      window.history.replaceState(null, '', window.location.pathname);
    }
    apiRequest<typeof user>('/api/auth/me')
      .then(setUser)
      .catch((error: unknown) => {
        const code = error instanceof ApiError && error.status === 401 ? 'session-expired' : error instanceof ApiError && error.status === 403 ? 'unauthorized' : error instanceof ApiError && (error.status === 0 || error.status >= 500) ? 'unavailable' : '';
        router.replace(code ? `/admin/login?error=${code}` : '/admin/login');
      })
      .finally(() => setLoading(false));
  }, [router]);

  const logout = async () => {
    setLoggingOut(true);
    let failed = false;
    try {
      await revokeAuthSession();
    } catch {
      failed = true;
    } finally {
      clearAuthTokens();
      router.replace(failed ? '/admin/login?error=logout-failed' : '/admin/login');
    }
  };

  if (loading) return <main className="min-h-screen bg-[#141414] p-6 text-sm text-[#9c9b98]" role="status"><p className="mb-6">Checking admin session…</p><div className="mx-auto grid max-w-md gap-3"><AdminSkeleton rows={3} /></div></main>;
  if (!user) return null;

  return <AdminToastProvider><div className="min-h-screen bg-[#141414] text-[#f4f2ee]">
    <aside className="admin-sidebar-scroll fixed inset-y-0 left-0 z-20 hidden w-64 flex-col overflow-y-auto border-r border-white/10 bg-[#191919] p-5 lg:flex">
      <Link href="/" className="mb-8 block shrink-0 text-2xl font-black tracking-[-.08em] focus-visible:outline-2 focus-visible:outline-[#f06445]">B<span className="text-[#f06445]">.</span><small className="ml-2 text-[9px] font-normal uppercase tracking-[.15em] text-[#9c9b98]">CMS</small></Link>
      <nav aria-label="Admin sections" className="flex-1 space-y-1 pb-4">{links.map(([label, href]) => {
        const isActive = href === '/admin' ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
        return <Link key={href} href={href} aria-current={isActive ? 'page' : undefined} className={`block px-3 py-2.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-[#f06445] ${isActive ? 'bg-[#f06445] text-white' : 'text-[#9c9b98] hover:bg-white/5 hover:text-white'}`}>{label}</Link>;
      })}</nav>
    </aside>
    <div className="lg:pl-64">
      <header className="sticky top-0 z-10 flex min-h-16 items-center justify-between gap-4 border-b border-white/10 bg-[#141414]/95 px-5 backdrop-blur">
        <div className="min-w-0"><p className="font-mono text-[9px] uppercase tracking-[.16em] text-[#f06445]">Private workspace</p><p className="text-sm font-semibold">Portfolio CMS</p></div>
        <div className="flex items-center gap-3 text-xs text-[#9c9b98]">{user.picture && <img src={user.picture} alt="" className="h-8 w-8 rounded-full" />}<span className="hidden max-w-48 truncate sm:block">{user.name ?? user.email}</span><button type="button" disabled={loggingOut} aria-busy={loggingOut || undefined} className="border border-white/15 px-3 py-2 hover:border-[#f06445] hover:text-white focus-visible:outline-2 focus-visible:outline-[#f06445] disabled:opacity-50" onClick={logout}>{loggingOut ? 'Signing out…' : 'Log out'}</button></div>
      </header>
      <div className="border-b border-white/10 bg-[#191919] px-5 py-2 lg:px-8"><nav aria-label="Breadcrumb"><ol className="flex items-center gap-2 text-xs text-[#9c9b98]"><li><Link href="/admin" className="hover:text-white focus-visible:outline-2 focus-visible:outline-[#f06445]">Admin</Link></li>{activeLink && <><li aria-hidden="true">/</li><li aria-current="page" className="text-[#f4f2ee]">{activeLink[0]}</li></>}</ol></nav></div>
      <nav aria-label="Admin sections" className="flex gap-2 overflow-x-auto border-b border-white/10 bg-[#191919] p-3 lg:hidden">{links.map(([label, href]) => {
        const isActive = href === '/admin' ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
        return <Link key={href} href={href} aria-current={isActive ? 'page' : undefined} className={`whitespace-nowrap px-3 py-2 text-[11px] focus-visible:outline-2 focus-visible:outline-[#f06445] ${isActive ? 'bg-[#f06445] text-white' : 'bg-white/5 text-[#9c9b98]'}`}>{label}</Link>;
      })}</nav>
      <main className="mx-auto max-w-360 p-5 sm:p-8">{children}</main>
    </div>
  </div></AdminToastProvider>;
}
