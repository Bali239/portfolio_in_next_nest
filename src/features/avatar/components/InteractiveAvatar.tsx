
'use client';

import Image from 'next/image';
import { useState, type PointerEvent } from 'react';

export function InteractiveAvatar() {
  const [imageSource, setImageSource] = useState('/models/avatar.jpg');
  const [hasFallback, setHasFallback] = useState(false);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse') return;

    const bounds = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    event.currentTarget.style.setProperty('--tilt-x', `${-y * 7}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${x * 8}deg`);
  }

  function resetPointer(event: PointerEvent<HTMLElement>) {
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  }

  function handleImageError() {
    if (!hasFallback) {
      setHasFallback(true);
      setImageSource('/models/picture.jpg');
    }
  }

  return (
    <section
      className="avatar-card"
      aria-label="Interactive portrait of Bilal"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      onPointerCancel={resetPointer}
    >
      <div className="avatar-stage">
        {/* Decorative orbit rings */}
        <div
          className="avatar-orbit avatar-orbit-outer"
          aria-hidden="true"
        />

        <div
          className="avatar-orbit avatar-orbit-inner"
          aria-hidden="true"
        />

        {/* Portrait */}
        <div className="avatar-portrait">
          <Image
            src={imageSource}
            alt="Portrait of Bilal"
            fill
            priority
            sizes="(max-width: 760px) 72vw, 360px"
            className="avatar-image"
            onError={handleImageError}
          />
        </div>

        {/* Decorative accent */}
        <span className="avatar-accent" aria-hidden="true" />
      </div>
    </section>
  );
}
