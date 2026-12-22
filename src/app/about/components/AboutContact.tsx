
import Link from 'next/link';
import { ArrowUpRight, Mail, Sparkles } from 'lucide-react';
import { CopyEmailButton } from '@/components/contact/CopyEmailButton';
import type { ContactContent, ProfileContent } from '@/lib/api/portfolio-content';

export function AboutContact({
  profile,
  contact,
}: {
  profile?: ProfileContent;
  contact?: ContactContent;
}) {
  const email = contact?.email?.trim() || profile?.email?.trim();

  const validEmail =
    email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ? email
      : undefined;

  const availability =
    profile?.availabilityStatus?.trim() ||
    contact?.availabilityMessage?.trim();

  const currentPosition = [
    contact?.currentRole?.trim(),
    contact?.currentCompany?.trim(),
  ]
    .filter(Boolean)
    .join(' · ');

  const status =
    availability ||
    (contact?.currentlyWorking
      ? 'Currently working'
      : 'Open to meaningful opportunities');

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate scroll-mt-24 overflow-hidden border-t border-white/10 py-[clamp(48px,7vw,80px)]"
      data-reveal
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="animate-ambient-breathe pointer-events-none absolute -right-32 -top-40 -z-10 h-96 w-96 rounded-full bg-[#f06445]/[0.07] blur-[100px]"
      />

      <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
        <div className="max-w-3xl">
          <div className="mb-7 flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#f06445]/30 text-[#f06445]">
              <Sparkles size={14} aria-hidden="true" />
            </span>
            <p className="m-0 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f06445]">
              Get in touch
            </p>
          </div>

          <h2
            id="contact-title"
            className="m-0 text-[clamp(42px,7vw,84px)] font-bold leading-[0.98] tracking-[-0.075em] text-[#f2f0ea]"
          >
            Want to work
            <br />
            <span className="text-[#f06445]">together?</span>
          </h2>

          <p className="mb-0 mt-7 max-w-lg text-sm leading-7 text-[#99958f]">
            If you have a project, role, or idea you&apos;d like to discuss,
            send me a message.
          </p>
        </div>

        <div className="flex flex-col items-start gap-5 lg:items-end">
          <Link
            href="/contact"
            className="group inline-flex min-h-14 items-center gap-10 bg-[#f06445] px-6 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#191817] transition-all duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#ff795a] hover:shadow-[0_8px_35px_rgba(240,100,69,0.18)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f06445]"
          >
            Start a conversation
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="transition-transform duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

          {validEmail && (
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${validEmail}`}
                className="group inline-flex items-center gap-2 py-2 text-xs text-[#c4c0b9] transition-colors duration-200 hover:text-[#f06445] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f06445]"
              >
                <Mail size={14} aria-hidden="true" />
                {validEmail}
                <ArrowUpRight
                  size={13}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <CopyEmailButton email={validEmail} compact />
            </div>
          )}
        </div>
      </div>

      {/* Availability footer */}
      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span
            className="relative flex h-2 w-2"
            aria-hidden="true"
          >
            <span className="absolute inline-flex h-full w-full animate-[pulse_2.8s_ease-in-out_infinite] rounded-full bg-[#f06445] opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#f06445]" />
          </span>

          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#c4c0b9]">
            {status}
          </span>

          {currentPosition && (
            <>
              <span className="text-[#625e58]">/</span>
              <span className="text-[10px] text-[#85817b]">
                {currentPosition}
              </span>
            </>
          )}
        </div>

        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#68655f]">
          Available for a chat
        </span>
      </div>
    </section>
  );
}
