export function SectionHeading({
  eyebrow,
  title,
  id,
}: {
  eyebrow: string;
  title: string;
  id: string;
}) {
  return (
    <header className="mb-9 grid grid-cols-[minmax(0,.62fr)_minmax(0,1.38fr)] items-end gap-8 border-b border-white/10 pb-4 max-[700px]:grid-cols-1 max-[700px]:gap-3" data-reveal>
      <p className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f06445]">{eyebrow}</p>
      <h2 id={id} className="m-0 text-[clamp(32px,5vw,58px)] font-bold leading-[.98] tracking-[-.065em]">{title}<span className="text-[#f06445]">.</span></h2>
    </header>
  );
}