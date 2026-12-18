'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface PageMotionProps {
  children: ReactNode;
}

export function PageMotion({ children }: PageMotionProps) {
  const container = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useGSAP(
    () => {
      if (!mounted) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      const root = container.current;
      if (!root) return;

      const transition = gsap.timeline({ defaults: { ease: 'power3.out' } });
      const animateFrom = (
        selector: string,
        vars: gsap.TweenVars,
        position?: string,
      ) => {
        const targets = root.querySelectorAll(selector);
        if (targets.length > 0) {
          transition.from(targets, vars, position);
        }
      };

      const curtain = root.querySelector('.transition-curtain');
      if (curtain) {
        transition.fromTo(
          curtain,
          { scaleY: 1 },
          {
            scaleY: 0,
            duration: 0.72,
            ease: 'power4.inOut',
            transformOrigin: 'top',
          },
        );
      }

      animateFrom('[data-motion="nav"]', {
        y: -18,
        autoAlpha: 0,
        duration: 0.55,
      }, '-=0.28');
      animateFrom('[data-motion="eyebrow"]', {
        y: 14,
        autoAlpha: 0,
        duration: 0.48,
      }, '-=0.24');
      animateFrom('[data-motion="title"]', {
        y: 42,
        autoAlpha: 0,
        duration: 0.78,
        clearProps: 'all',
      }, '-=0.2');
      animateFrom('[data-motion="copy"]', {
        y: 24,
        autoAlpha: 0,
        duration: 0.62,
      }, '-=0.42');
      animateFrom('[data-motion="portrait"]', {
        y: 48,
        scale: 0.94,
        autoAlpha: 0,
        duration: 0.9,
      }, '-=0.55');
      animateFrom('[data-motion="cta"]', {
        y: 16,
        autoAlpha: 0,
        duration: 0.48,
      }, '-=0.5');

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          y: 36,
          autoAlpha: 0,
          duration: 0.82,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true,
          },
        });
      });

      const spinningElements = root.querySelectorAll('[data-spin]');
      if (spinningElements.length > 0) {
        gsap.to(spinningElements, {
          rotation: 360,
          duration: 36,
          ease: 'none',
          repeat: -1,
        });
      }

      const portrait = container.current?.querySelector<HTMLElement>(
        '[data-float]',
      );

      if (portrait) {
        gsap.to(portrait, {
          y: -5,
          duration: 6,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });

        gsap.to(portrait, {
          yPercent: 3,
          ease: 'none',
          scrollTrigger: {
            trigger: portrait,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    },
    { scope: container, dependencies: [pathname, mounted], revertOnUpdate: true },
  );

  return (
    <div ref={container} className="min-h-screen">
      <div className="pointer-events-none fixed inset-0 z-[100] origin-top scale-y-0 bg-[#f06445]" aria-hidden="true" />
      {children}
    </div>
  );
}
