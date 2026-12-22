export function SectionHeading({
  eyebrow,
  title,
  id,
  meta,
}: {
  eyebrow: string;
  title: string;
  id: string;
  meta?: string;
}) {
  return (
    <header
      className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5"
      data-reveal
    >
      <div className="min-w-0">
        <p className="mb-2.5 flex items-center gap-2.5 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#f06445]">
          <span className="h-px w-5 bg-[#f06445]/60" aria-hidden="true" />
          {eyebrow}
        </p>

        <h2
          id={id}
          className="m-0 wrap-break-word text-[clamp(30px,4.2vw,50px)] font-bold leading-[0.96] tracking-[-0.055em] text-[#f4f2ee]"
        >
          {title}
          <span className="text-[#f06445]">.</span>
        </h2>
      </div>

      {meta && (
        <span className="pb-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[#85817b]">
          {meta}
        </span>
      )}
    </header>
  );
}
