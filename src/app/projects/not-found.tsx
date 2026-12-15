import Link from 'next/link';
import { SiteNav } from '@/components/layout/SiteNav';

export default function ProjectNotFound() {
  return (
    <main className="shell">
      <SiteNav />
      <section className="status-panel">
        <p className="eyebrow">404 · Project not found</p>
        <h1>This project isn&apos;t available.</h1>
        <p>It may have been removed or the address may be incorrect.</p>
        <Link className="text-link" href="/projects">
          Browse all projects <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}
