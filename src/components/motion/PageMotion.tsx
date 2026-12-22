
'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';

gsap.registerPlugin(ScrollTrigger);

interface PageMotionProps {
  children: ReactNode;
}

export function PageMotion({ children }: PageMotionProps) {
  const container = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const root = container.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const context = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(root.querySelectorAll('[data-motion]'), {
          clearProps: 'all',
        });

        return;
      }

      const transition = gsap.timeline({
        defaults: {
          ease: 'power3.out',
        },
      });

      // Page transition curtain
      const curtain = root.querySelector('.transition-curtain');

      if (curtain) {
        transition.fromTo(
          curtain,
          { scaleY: 1 },
          {
            scaleY: 0,
            duration: 0.7,
            ease: 'power4.inOut',
            transformOrigin: 'top',
          },
        );
      }

      // Navigation
      transition.from(
        '[data-motion="nav"]',
        {
          y: -14,
          autoAlpha: 0,
          duration: 0.5,
          clearProps: 'all',
        },
        '-=0.3',
      );

      // Hero content
      const heroAnimations: Array<{
        selector: string;
        vars: gsap.TweenVars;
        position: string;
      }> = [
        {
          selector: '[data-motion="eyebrow"]',
          vars: { y: 14, autoAlpha: 0, duration: 0.45 },
          position: '-=0.2',
        },
        {
          selector: '[data-motion="title"]',
          vars: {
            y: 38,
            autoAlpha: 0,
            duration: 0.75,
            clearProps: 'all',
          },
          position: '-=0.18',
        },
        {
          selector: '[data-motion="copy"]',
          vars: { y: 20, autoAlpha: 0, duration: 0.55 },
          position: '-=0.4',
        },
        {
          selector: '[data-motion="portrait"]',
          vars: {
            y: 35,
            scale: 0.96,
            autoAlpha: 0,
            duration: 0.85,
          },
          position: '-=0.45',
        },
        {
          selector: '[data-motion="cta"]',
          vars: { y: 14, autoAlpha: 0, duration: 0.45 },
          position: '-=0.4',
        },
      ];

      heroAnimations.forEach(({ selector, vars, position }) => {
        const elements = root.querySelectorAll(selector);

        if (elements.length) {
          transition.from(elements, vars, position);
        }
      });

      // Scroll reveals
      gsap.utils.toArray<HTMLElement>(
        '[data-reveal]',
        root,
      ).forEach((element) => {
        gsap.from(element, {
          y: 30,
          autoAlpha: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Continuous decorative rotation
      const spinningElements = root.querySelectorAll('[data-spin]');

      if (spinningElements.length) {
        gsap.to(spinningElements, {
          rotation: 360,
          duration: 36,
          ease: 'none',
          repeat: -1,
        });
      }

      // Portrait floating animation
      const portrait = root.querySelector<HTMLElement>('[data-float]');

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
    }, root);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    return () => {
      window.clearTimeout(refreshTimer);
      context.revert();
    };
  }, [pathname]);

  return (
    <div ref={container} className="min-h-screen">
      <div
        className="transition-curtain pointer-events-none fixed inset-0 z-[100] origin-top scale-y-0 bg-[#f06445]"
        aria-hidden="true"
      />

      {children}
    </div>
  );
}
