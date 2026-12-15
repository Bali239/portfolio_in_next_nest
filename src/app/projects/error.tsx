'use client';

export default function ProjectsError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto w-[min(1440px,calc(100%-112px))] max-[760px]:w-[calc(100%-36px)]">
      <section className="flex min-h-[260px] flex-col items-start justify-center border-b border-[rgba(244,242,238,0.16)]" role="alert">
        <p className="mb-[22px] font-mono text-[10px] font-semibold uppercase tracking-[0.11em] text-[#f06445]">Projects</p>
        <h1 className="mb-3 text-[clamp(30px,5vw,52px)] font-extrabold tracking-[-0.07em]">Projects are temporarily unavailable.</h1>
        <p className="text-[14px] leading-[1.7] text-[#9c9b98]">Please try again in a moment.</p>
        <button className="mt-3 min-h-[42px] border border-[rgba(244,242,238,0.16)] bg-[#252525] px-[15px] text-[10px] font-extrabold uppercase tracking-[0.06em] transition hover:border-[#f06445] hover:bg-[#f06445]" onClick={reset}>
          Try again
        </button>
      </section>
    </main>
  );
}
