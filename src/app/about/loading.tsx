export default function AboutLoading() {
  return <main className="mx-auto w-[min(1440px,calc(100%-112px))] animate-pulse pb-24 max-[1020px]:w-[min(1440px,calc(100%-72px))] max-[760px]:w-[calc(100%-36px)] max-[420px]:w-[calc(100%-28px)]" role="status" aria-label="Loading profile">
    <div className="h-16 border-b border-white/10" />
    <header className="py-16">
      <div className="h-3 w-28 bg-white/10" />
      <div className="mt-7 h-16 max-w-3xl bg-white/10 sm:h-24" />
      <div className="mt-6 h-4 max-w-2xl bg-white/10" />
      <div className="mt-3 h-4 max-w-xl bg-white/10" />
    </header>
    <section aria-hidden="true">
      <div className="mb-8 h-10 w-48 bg-white/10" />
      <div className="flex gap-2"><span className="h-10 w-24 bg-white/10" /><span className="h-10 w-32 bg-white/10" /><span className="h-10 w-28 bg-white/10" /></div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{[1, 2, 3].map((item) => <div key={item} className="h-52 border border-white/10 bg-white/[.025]" />)}</div>
    </section>
  </main>;
}
