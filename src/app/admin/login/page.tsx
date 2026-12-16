'use client';

import Link from 'next/link';
import { API_URL } from '@/lib/api/client';

export default function AdminLoginPage() {
  const code = typeof window === 'undefined' ? null : new URLSearchParams(window.location.search).get('error');
  const error = code === 'unauthorized' ? 'This Google account is not authorized for the admin workspace.' : code === 'unavailable' ? 'Google sign-in or the database is temporarily unavailable. Check the server logs and try again.' : null;

  return <main className="grid min-h-screen place-items-center bg-[#141414] px-6 text-[#f4f2ee]"><section className="w-full max-w-md border border-white/10 bg-[#1e1e1e] p-8"><p className="mb-3 font-mono text-[10px] uppercase tracking-[.16em] text-[#f06445]">Private workspace</p><h1 className="mb-3 text-4xl font-black tracking-[-.08em]">Admin login<span className="text-[#f06445]">.</span></h1><p className="mb-8 text-sm leading-7 text-[#9c9b98]">Sign in with the authorized Google account to manage your portfolio.</p>{error && <p role="alert" className="mb-5 border border-[#f06445]/30 bg-[#f06445]/10 p-3 text-sm leading-6 text-[#ff9b84]">{error}</p>}<a className="flex min-h-12 items-center justify-center bg-[#f06445] px-5 text-xs font-bold uppercase tracking-wider hover:bg-[#ff7654]" href={`${API_URL}/api/auth/google`}>Continue with Google <span className="ml-3 text-base">↗</span></a><Link className="mt-6 block text-center text-xs text-[#9c9b98] hover:text-white" href="/">Return to portfolio</Link></section></main>;
}
