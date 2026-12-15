export default function ProjectsLoading() {
  return (
    <main className="mx-auto w-[min(1440px,calc(100%-112px))] max-[760px]:w-[calc(100%-36px)]">
      <section className="flex min-h-[260px] flex-col items-start justify-center border-b border-[rgba(244,242,238,0.16)]" aria-live="polite">
        <p className="mb-[22px] font-mono text-[10px] font-semibold uppercase tracking-[0.11em] text-[#f06445]">Projects</p>
        <h1 className="text-[clamp(30px,5vw,52px)] font-extrabold tracking-[-0.07em]">Loading projects…</h1>
      </section>
    </main>
  );
}
