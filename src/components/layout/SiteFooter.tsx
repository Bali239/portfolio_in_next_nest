
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { FaLinkedinIn } from 'react-icons/fa';
import {
  SiFacebook,
  SiGithub,
  SiInstagram,
  SiYoutube,
} from 'react-icons/si';

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
];

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/bali239',
    Icon: SiGithub,
  },
  {
    label: 'LinkedIn',
    href: '',
    Icon: FaLinkedinIn,
  },
  {
    label: 'Instagram',
    href: '',
    Icon: SiInstagram,
  },
  {
    label: 'YouTube',
    href: '',
    Icon: SiYoutube,
  },
  {
    label: 'Facebook',
    href: '',
    Icon: SiFacebook,
  },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-[#111111] text-[#f4f1eb]">
      <div className="about-container py-10 sm:py-12" data-reveal>

        {/* Identity and contact */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <Link
              href="/"
              aria-label="Muhammad Bilal home"
              className="group inline-block text-2xl font-semibold tracking-[-0.08em] transition-transform duration-200 active:scale-95"
            >
              B
              <span className="inline-block text-[#f06445] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-white">
                .
              </span>
            </Link>

            <p className="mt-2 text-sm text-white/45">
              Building ideas into meaningful digital experiences.
            </p>
          </div>

          <Link
            href="/contact"
            className="group flex w-fit items-center gap-2 py-1 text-sm text-white/55 transition-colors duration-[260ms] hover:text-[#f06445] active:scale-[0.99]"
          >
            Have a project in mind?
            <span className="font-medium text-white transition-colors duration-[260ms] group-hover:text-[#f06445]">
              Let&apos;s talk
            </span>
            <ArrowUpRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Navigation and social icons */}
        <div className="mt-10 flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-3"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative py-1 text-xs text-white/45 transition-colors duration-[260ms] hover:text-white"
              >
                {item.label}

                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#f06445] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />
              </Link>
            ))}
          </nav>

          <div
            aria-label="Social media profiles"
            className="flex items-center gap-2"
          >
            {socialLinks
              .filter((social) => social.href.trim())
              .map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit my ${label} profile`}
                  title={label}
                  className="group flex h-9 w-9 items-center justify-center rounded-full text-white/45 transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-[#f06445]/10 hover:text-[#f06445] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f06445] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111]"
                >
                  <Icon
                    size={17}
                    strokeWidth={1.7}
                    className="transition-transform duration-300 group-hover:scale-110"
                  />
                </a>
              ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 text-[11px] text-white/30">
          <p>© {year} Muhammad Bilal</p>
          <p>Designed & developed with intention.</p>
        </div>
      </div>
    </footer>
  );
}
