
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
    <header
      className="mb-10 grid grid-cols-[minmax(0,.62fr)_minmax(0,1.38fr)] items-end gap-8 border-b border-white/10 pb-5 max-[700px]:grid-cols-1 max-[700px]:gap-3 max-[700px]:pb-4"
      data-reveal
    >
      <p className="m-0 pb-1 font-mono text-[9px] font-semibold uppercase tracking-[.16em] text-[#f06445]">
        <span className="mr-2 text-[#77736d]" aria-hidden="true">
          /
        </span>
        {eyebrow}
      </p>

      <h2
        id={id}
        className="m-0 wrap-break-word text-[clamp(34px,5vw,62px)] font-semibold leading-[.98] tracking-[-.065em] text-[#e7e2db]"
      >
        {title}
        <span className="text-[#f06445]">.</span>
      </h2>
    </header>
  );
}
