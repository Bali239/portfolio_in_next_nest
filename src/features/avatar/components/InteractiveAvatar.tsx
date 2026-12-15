'use client';

import Image from 'next/image';
import { useEffect, useState, type PointerEvent } from 'react';

type SpeechStatus = 'idle' | 'speaking' | 'unsupported';

const introduction =
  "Hi, I'm Bilal! I'm a Software Engineering graduate and a Full Stack AI Engineer. I love building modern websites, web applications, and AI-powered solutions. I work with technologies like React, Next.js, NestJS, Node.js, and MongoDB. I'm always learning new things and improving my skills. Feel free to explore my projects and get to know my work. Thanks for visiting!";

export function InteractiveAvatar() {
  const [speechStatus, setSpeechStatus] = useState<SpeechStatus>('idle');

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function toggleSpeech() {
    if (!('speechSynthesis' in window)) {
      setSpeechStatus('unsupported');
      return;
    }

    if (speechStatus === 'speaking') {
      window.speechSynthesis.cancel();
      setSpeechStatus('idle');
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(introduction);
    utterance.lang = 'en-US';
    utterance.rate = 0.96;
    utterance.pitch = 1.02;
    utterance.onstart = () => setSpeechStatus('speaking');
    utterance.onend = () => setSpeechStatus('idle');
    utterance.onerror = () => setSpeechStatus('unsupported');
    window.speechSynthesis.speak(utterance);
  }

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

  const statusMessage = {
    idle: 'Ready to say hello',
    speaking: 'Speaking introduction',
    unsupported: 'Speech playback is unavailable in this browser',
  }[speechStatus];

  return (
    <section
      className="avatar-card"
      aria-label="Animated portfolio avatar"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className="avatar-stage" data-speaking={speechStatus === 'speaking'}>
        <div className="avatar-orbit avatar-orbit-outer" aria-hidden="true" />
        <div className="avatar-orbit avatar-orbit-inner" aria-hidden="true" />
        <div className="avatar-portrait">
          <Image
            src="/models/picture.jpg"
            alt="Portrait of Bilal"
            fill
            priority
            sizes="(max-width: 760px) 72vw, 360px"
            className="avatar-image"
          />
        </div>
        <div className="avatar-index" aria-hidden="true">PORTRAIT / 01</div>
        <div className="avatar-wave" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="avatar-controls">
        <button
          className="avatar-speech-button"
          type="button"
          onClick={toggleSpeech}
          aria-pressed={speechStatus === 'speaking'}
        >
          <span className="speech-button-icon" aria-hidden="true">
            {speechStatus === 'speaking' ? 'Ⅱ' : '▶'}
          </span>
          {speechStatus === 'speaking' ? 'Stop introduction' : 'Hear introduction'}
        </button>
        <p className="avatar-status" aria-live="polite">{statusMessage}</p>
      </div>
    </section>
  );
}
