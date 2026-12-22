
'use client';

import Image from 'next/image';
import { useState } from 'react';

export function AboutPortrait({
  src,
  name,
}: {
  src: string;
  name: string;
}) {
  const [failed, setFailed] = useState(false);

  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <div className="group relative isolate w-full overflow-hidden bg-[#1c1b19]">

      {/* Portrait aspect ratio */}
      <div className="relative aspect-[4/5] max-h-[570px] w-full overflow-hidden">

        {!failed ? (
          <Image
            src={src}
            alt={`Portrait of ${name}`}
            fill
            priority
            sizes="(max-width: 760px) 90vw, 42vw"
            className="object-cover object-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.035]"
            onError={() => setFailed(true)}
          />
        ) : (
          <div
            className="absolute inset-0 grid place-items-center overflow-hidden bg-[#201e1c]"
            role="img"
            aria-label={`Portrait unavailable for ${name}`}
          >
            {/* Background decoration */}
            <span
              aria-hidden="true"
              className="absolute h-[65%] w-[65%] rounded-full border border-[#f06445]/10"
            />

            <span
              aria-hidden="true"
              className="absolute h-[48%] w-[48%] rounded-full border border-[#f06445]/10"
            />

            <span className="relative font-mono text-[clamp(80px,12vw,150px)] font-bold leading-none tracking-[-.1em] text-[#f06445]/80">
              {initials || '?'}
            </span>
          </div>
        )}

        {/* Image treatment */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/[0.04]"
        />

        {/* Inner frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-white/[0.16] transition-colors duration-500 group-hover:border-[#f06445]/40"
        />

        {/* Corner accent */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-3 h-8 w-8 border-b-2 border-r-2 border-[#f06445]/70"
        />
      </div>
    </div>
  );
}
