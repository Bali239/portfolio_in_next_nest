'use client';

import Image from 'next/image';
import { useState } from 'react';

export function AboutPortrait({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('');

  return (
    <div className="relative aspect-[4/5] max-h-[570px] w-full overflow-hidden bg-[#262321]">
      {!failed ? <Image
        src={src}
        alt={`Portrait of ${name}`}
        fill
        priority
        sizes="(max-width: 760px) 90vw, 42vw"
        className="object-cover object-center transition-transform duration-700 hover:scale-[1.025]"
        onError={() => setFailed(true)}
      /> : <div className="grid h-full place-items-center" aria-hidden="true"><span className="font-mono text-8xl font-semibold uppercase tracking-[-0.08em] text-[#f06445]">{initials}</span></div>}
      <span className="pointer-events-none absolute inset-3 border border-white/15" aria-hidden="true" />
    </div>
  );
}