'use client';

export default function ProjectsError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="shell">
      <section className="status-panel" role="alert">
        <p className="eyebrow">Projects</p>
        <h1>Projects are temporarily unavailable.</h1>
        <p>Please try again in a moment.</p>
        <button className="retry-button" onClick={reset}>
          Try again
        </button>
      </section>
    </main>
  );
}
