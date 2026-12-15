'use client';

import Image from 'next/image';
import { useState, type PointerEvent } from 'react';

export function InteractiveAvatar() {
  const [imageSource, setImageSource] = useState('/models/avatar.jpg');

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse') return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty('--tilt-x', `${-y * 5}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${x * 6}deg`);
  }

  function resetPointer(event: PointerEvent<HTMLElement>) {
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  }

  return (
    <section
      className="avatar-card"
      aria-label="Animated portfolio avatar"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className="avatar-stage">
        <div className="avatar-orbit avatar-orbit-outer" aria-hidden="true" />
        <div className="avatar-orbit avatar-orbit-inner" aria-hidden="true" />
        <div className="avatar-portrait">
          <Image
            src={imageSource}
            alt="Portrait of Bilal"
            fill
            priority
            sizes="(max-width: 760px) 72vw, 360px"
            className="avatar-image"
            onError={() => setImageSource('/models/picture.jpg')}
          />
        </div>
        <div className="avatar-index" aria-hidden="true">PORTRAIT / 01</div>
      </div>
    </section>
  );
}
