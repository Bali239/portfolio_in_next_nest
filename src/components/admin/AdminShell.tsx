'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { apiRequest, clearAuthTokens, storeAuthTokens } from '@/lib/api/client';

const links = [
  ['Overview', '/admin'], ['Projects', '/admin/projects'], ['Skills', '/admin/skills'], ['Experience', '/admin/experience'], ['Education', '/admin/education'], ['Certificates', '/admin/certificates'], ['Achievements', '/admin/achievements'], ['Services', '/admin/services'], ['Testimonials', '/admin/testimonials'], ['Profile', '/admin/profile'], ['Contact', '/admin/contact'], ['Social links', '/admin/social-links'], ['Settings', '/admin/settings'],
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname(); const router = useRouter(); const [user, setUser] = useState<{ name?: string; email?: string; picture?: string } | null>(null); const [loading, setLoading] = useState(true);
  useEffect(() => { const params = new URLSearchParams(window.location.hash.slice(1)); const access = params.get('access_token'); const refresh = params.get('refresh_token'); if (access && refresh) { storeAuthTokens(access, refresh); window.history.replaceState(null, '', window.location.pathname); } apiRequest<typeof user>('/api/auth/me').then(setUser).catch(() => router.replace('/admin/login')).finally(() => setLoading(false)); }, [router]);
  if (loading) return <div className="grid min-h-screen place-items-center bg-[#141414] text-sm text-[#9c9b98]">Loading admin workspace…</div>;
  if (!user) return null;
  return <div className="min-h-screen bg-[#141414] text-[#f4f2ee]"><aside className="fixed inset-y-0 left-0 z-20 hidden w-64 border-r border-white/10 bg-[#191919] p-5 lg:block"><Link href="/" className="mb-10 block text-2xl font-black tracking-[-.08em]">B<span className="text-[#f06445]">.</span><small className="ml-2 text-[9px] font-normal uppercase tracking-[.15em] text-[#9c9b98]">CMS</small></Link><nav className="space-y-1">{links.map(([label, href]) => <Link key={href} href={href} className={`block px-3 py-2.5 text-xs font-semibold transition ${pathname === href ? 'bg-[#f06445] text-white' : 'text-[#9c9b98] hover:bg-white/5 hover:text-white'}`}>{label}</Link>)}</nav></aside><div className="lg:pl-64"><header className="sticky top-0 z-10 flex min-h-16 items-center justify-between border-b border-white/10 bg-[#141414]/95 px-5 backdrop-blur"><div><p className="font-mono text-[9px] uppercase tracking-[.16em] text-[#f06445]">Private workspace</p><p className="text-sm font-semibold">Portfolio CMS</p></div><div className="flex items-center gap-3 text-xs text-[#9c9b98]">{user.picture && <img src={user.picture} alt="" className="h-8 w-8 rounded-full" />}<span className="hidden sm:block">{user.name ?? user.email}</span><button className="border border-white/15 px-3 py-2 hover:border-[#f06445] hover:text-white" onClick={async () => { try { await apiRequest('/api/auth/logout', { method: 'POST' }); } finally { clearAuthTokens(); router.replace('/admin/login'); } }}>Log out</button></div></header><nav className="flex gap-2 overflow-x-auto border-b border-white/10 bg-[#191919] p-3 lg:hidden">{links.map(([label, href]) => <Link key={href} href={href} className={`whitespace-nowrap px-3 py-2 text-[11px] ${pathname === href ? 'bg-[#f06445]' : 'bg-white/5 text-[#9c9b98]'}`}>{label}</Link>)}</nav><main className="mx-auto max-w-[1440px] p-5 sm:p-8">{children}</main></div></div>;
}
