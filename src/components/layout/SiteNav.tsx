'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function SiteNav() {
  const pathname = usePathname();

  return (
    <>
      <header
        className="fixed left-0 right-0 top-0 z-40 border-b border-white/[0.06] bg-[#1d1d1d]/85 backdrop-blur-xl"
        data-motion="nav"
      >
        <div className="about-container">
          <nav
            className="grid min-h-[78px] grid-cols-[1fr_auto_1fr] items-center gap-6 max-[760px]:min-h-[68px] max-[760px]:grid-cols-[auto_1fr] max-[760px]:gap-4 max-[420px]:gap-2"
            aria-label="Primary navigation"
          >
            {/* Logo */}
            <Link
              className="group inline-flex min-h-11 w-fit items-center text-[19px] font-black tracking-[-0.07em] transition-transform duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f06445]"
              href="/"
              aria-label="Bilal, home"
            >
              <span>
                B
                <span className="inline-block text-[#f06445] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:text-[#f4f2ee]">
                  .
                </span>
              </span>
            </Link>

            {/* Navigation links */}
            <div className="flex items-center gap-[clamp(24px,4vw,64px)] max-[760px]:justify-self-end max-[760px]:gap-[clamp(16px,5vw,32px)]">
              {navigation.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`group relative inline-flex min-h-11 items-center text-[10px] font-bold uppercase tracking-[0.1em] transition-colors duration-[260ms] ease-[cubic-bezier(0.4,0,0.2,1)] max-[760px]:text-[9px] ${
                      isActive
                        ? 'text-[#f4f2ee]'
                        : 'text-[#d3d0ca]/55 hover:text-[#f4f2ee]'
                    }`}
                  >
                    {item.label}

                    <span
                      aria-hidden="true"
                      className={`absolute bottom-2 left-0 right-0 h-px origin-left bg-[#f06445] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isActive
                          ? 'scale-x-100'
                          : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </Link>
                );
              })}
            </div>

            {/* CTA */}
            <Link
              className="group inline-flex min-h-9 items-center justify-self-end gap-3 border border-[rgba(244,242,238,0.16)] px-[12px] text-[9px] font-bold uppercase tracking-[0.1em] text-[#d3d0ca] transition-all duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#f06445] hover:bg-[#f06445]/[0.08] hover:text-[#f4f2ee] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f06445] max-[760px]:hidden"
              href="/contact"
            >
              <span>Get in touch</span>

              <ArrowUpRight
                size={13}
                aria-hidden="true"
                className="transition-transform duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </nav>
        </div>
      </header>
      <div className="h-[78px] max-[760px]:h-[68px]" aria-hidden="true" />
    </>
  );
}
