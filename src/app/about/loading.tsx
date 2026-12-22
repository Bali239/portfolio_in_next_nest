export default function AboutLoading() {
  return <main className="about-container animate-pulse pb-24" role="status" aria-label="Loading profile">
    <div className="h-19.5 border-b border-white/10" />
    <header className="grid min-h-120 grid-cols-[1.1fr_.9fr] items-center gap-10 py-16 max-[700px]:min-h-100 max-[700px]:grid-cols-1">
      <div>
        <div className="h-3 w-28 bg-white/10" />
        <div className="mt-7 h-14 max-w-2xl bg-white/10 sm:h-24" />
        <div className="mt-6 h-4 max-w-xl bg-white/10" />
        <div className="mt-3 h-4 max-w-md bg-white/10" />
      </div>
      <div className="aspect-4/3 w-full border border-white/10 bg-white/2.5 max-[700px]:hidden" />
    </header>
    <div className="h-12 border-y border-white/10" />
    <section className="py-16" aria-hidden="true">
      <div className="h-8 w-40 bg-white/10" />
      <div className="mt-8 grid gap-8 md:grid-cols-[.7fr_1.3fr]">
        <div className="h-20 bg-white/4" />
        <div className="space-y-3"><div className="h-4 bg-white/4" /><div className="h-4 max-w-3xl bg-white/4" /><div className="h-4 max-w-2xl bg-white/4" /></div>
      </div>
    </section>
  </main>;
}
