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

    // Skip editorial portfolio animations on admin routes.
    if (pathname.startsWith('/admin')) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;

    const clearAllMotionProps = () => {
      gsap.set(root.querySelectorAll('[data-motion], [data-reveal]'), {
        clearProps: 'all',
      });
    };

    if (motionQuery.matches) {
      clearAllMotionProps();
      return;
    }

    const context = gsap.context(() => {
      const transition = gsap.timeline({
        defaults: {
          ease: 'power3.out',
        },
      });

      // Subtle top route-progress accent instead of full-screen blocking curtain
      const progressBar = root.querySelector('.route-progress-bar');
      if (progressBar) {
        transition.fromTo(
          progressBar,
          { scaleX: 0, autoAlpha: 1, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.42,
            ease: 'power2.out',
          },
        );
        transition.to(
          progressBar,
          {
            autoAlpha: 0,
            duration: 0.25,
            ease: 'power1.out',
          },
          '-=0.1',
        );
      }

      // Navigation
      const navElements = root.querySelectorAll('[data-motion="nav"]');
      if (navElements.length) {
        transition.from(
          navElements,
          {
            y: -10,
            autoAlpha: 0,
            duration: 0.45,
            clearProps: 'transform,opacity,visibility',
          },
          0.05,
        );
      }

      // Coordinated hero content entrance
      const heroAnimations: Array<{
        selector: string;
        vars: gsap.TweenVars;
        position: string;
      }> = [
        {
          selector: '[data-motion="eyebrow"]',
          vars: {
            y: 12,
            autoAlpha: 0,
            duration: 0.45,
            clearProps: 'transform,opacity,visibility',
          },
          position: '0.1',
        },
        {
          selector: '[data-motion="title"]',
          vars: {
            y: 26,
            autoAlpha: 0,
            duration: 0.65,
            clearProps: 'transform,opacity,visibility',
          },
          position: '-=0.3',
        },
        {
          selector: '[data-motion="copy"]',
          vars: {
            y: 16,
            autoAlpha: 0,
            duration: 0.5,
            clearProps: 'transform,opacity,visibility',
          },
          position: '-=0.4',
        },
        {
          selector: '[data-motion="meta"]',
          vars: {
            y: 12,
            autoAlpha: 0,
            duration: 0.45,
            clearProps: 'transform,opacity,visibility',
          },
          position: '-=0.35',
        },
        {
          selector: '[data-motion="portrait"]',
          vars: {
            y: 24,
            scale: 0.97,
            autoAlpha: 0,
            duration: 0.72,
            clearProps: 'transform,opacity,visibility',
          },
          position: '-=0.45',
        },
        {
          selector: '[data-motion="cta"]',
          vars: {
            y: 14,
            autoAlpha: 0,
            duration: 0.45,
            clearProps: 'transform,opacity,visibility',
          },
          position: '-=0.45',
        },
      ];

      heroAnimations.forEach(({ selector, vars, position }) => {
        const elements = root.querySelectorAll(selector);
        if (elements.length) {
          transition.from(elements, vars, position);
        }
      });

      // Scroll reveals
      gsap.utils
        .toArray<HTMLElement>('[data-reveal]', root)
        .forEach((element) => {
          gsap.from(element, {
            y: 22,
            autoAlpha: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
              trigger: element,
              start: 'top 90%',
              once: true,
            },
          });
        });

      // Continuous decorative orbital rotation
      const spinningElements = root.querySelectorAll('[data-spin]');
      if (spinningElements.length) {
        gsap.to(spinningElements, {
          rotation: 360,
          duration: 32,
          ease: 'none',
          repeat: -1,
        });
      }

      const counterSpinningElements = root.querySelectorAll('[data-spin-reverse]');
      if (counterSpinningElements.length) {
        gsap.to(counterSpinningElements, {
          rotation: -360,
          duration: 44,
          ease: 'none',
          repeat: -1,
        });
      }

      // Portrait floating + restrained desktop scroll parallax
      const floatElements = root.querySelectorAll<HTMLElement>('[data-float]');
      if (floatElements.length) {
        gsap.to(floatElements, {
          y: -6,
          duration: 5.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });

        if (isDesktop) {
          floatElements.forEach((el) => {
            gsap.to(el, {
              yPercent: 3,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            });
          });
        }
      }
    }, root);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        context.revert();
        clearAllMotionProps();
      }
    };

    motionQuery.addEventListener('change', handleMotionChange);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 180);

    return () => {
      window.clearTimeout(refreshTimer);
      motionQuery.removeEventListener('change', handleMotionChange);
      context.revert();
    };
  }, [pathname]);

  return (
    <div ref={container} className="min-h-screen">
      <div
        className="route-progress-bar pointer-events-none fixed left-0 right-0 top-0 z-[100] h-[2px] origin-left scale-x-0 bg-[#f06445] opacity-0"
        aria-hidden="true"
      />

      {children}
    </div>
  );
}
