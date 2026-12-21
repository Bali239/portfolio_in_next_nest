'use client';

import { useEffect, useState } from 'react';
import { apiRequest } from '@/lib/api/client';
import { AdminButton, AdminSkeleton } from '@/components/admin/Feedback';

type Dashboard = { counts: Record<string, number>; projectCount: number; recentActivities: Array<{ action: string; resourceType: string; createdAt: string }> };
export default function AdminDashboard() {
	const [data, setData] = useState<Dashboard | null>(null);
	const [error, setError] = useState('');
	const [loading, setLoading] = useState(true);
	const [attempt, setAttempt] = useState(0);

	useEffect(() => {
		let active = true;
		apiRequest<Dashboard>('/api/admin/dashboard')
			.then((result) => { if (active) setData(result); })
			.catch((requestError) => { if (active) setError(requestError instanceof Error ? requestError.message : 'Unable to load the dashboard.'); })
			.finally(() => { if (active) setLoading(false); });
		return () => { active = false; };
	}, [attempt]);

	const retry = () => {
		setError('');
		setLoading(true);
		setAttempt((current) => current + 1);
	};

	if (loading) return <div aria-label="Loading dashboard" role="status"><div className="mb-8 h-20 animate-pulse bg-white/4" /><div className="grid grid-cols-2 gap-3 md:grid-cols-4"><AdminSkeleton rows={4} /></div><div className="mt-8"><AdminSkeleton rows={4} /></div></div>;
	if (error || !data) return <section role="alert" className="border border-red-400/30 bg-[#1e1e1e] p-6"><h1 className="text-xl font-bold">Dashboard unavailable</h1><p className="mt-2 text-sm text-red-200">{error || 'The dashboard response was empty.'}</p><AdminButton type="button" variant="secondary" className="mt-4" onClick={retry}>Try again</AdminButton></section>;

	return <div>
		<header className="mb-8"><p className="mb-2 font-mono text-[10px] uppercase tracking-[.16em] text-[#f06445]">Overview</p><h1 className="text-3xl font-black sm:text-4xl">Good to see you.</h1><p className="mt-2 text-sm text-[#9c9b98]">Your content and recent activity at a glance.</p></header>
		<div className="grid grid-cols-2 gap-3 md:grid-cols-4">{Object.entries(data.counts).map(([label, value]) => <div className="border border-white/10 bg-[#1e1e1e] p-5" key={label}><p className="font-mono text-[10px] uppercase tracking-wider text-[#9c9b98]">{label.replaceAll('-', ' ')}</p><p className="mt-4 text-3xl font-black">{value}</p>{label === 'projects' && <p className="mt-1 text-xs text-[#f06445]">{data.projectCount} total</p>}</div>)}</div>
		<section aria-labelledby="activity-title" className="mt-8 border border-white/10 bg-[#1e1e1e] p-5 sm:p-6"><h2 id="activity-title" className="mb-4 text-lg font-bold">Recent activity</h2>{data.recentActivities.length ? <ul className="divide-y divide-white/10">{data.recentActivities.map((activity, index) => {
			const date = new Date(activity.createdAt);
			return <li className="flex flex-wrap justify-between gap-2 py-3 text-sm" key={`${activity.createdAt}-${index}`}><span><strong className="capitalize">{activity.action}</strong> {activity.resourceType}</span><time className="text-xs text-[#9c9b98]">{Number.isNaN(date.getTime()) ? 'Date unavailable' : date.toLocaleString()}</time></li>;
		})}</ul> : <p className="text-sm text-[#9c9b98]">Your administrative activity will appear here.</p>}</section>
	</div>;
}
