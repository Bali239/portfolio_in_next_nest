
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  MapPin,
  Globe,
} from 'lucide-react';
import { FaLinkedinIn } from 'react-icons/fa';
import {
  SiFacebook,
  SiGithub,
  SiInstagram,
  SiYoutube,
} from 'react-icons/si';

import type {
  AchievementContent,
  CertificateContent,
  EducationContent,
  ExperienceContent,
  PortfolioContent,
  ProfileContent,
  ServiceContent,
  SkillContent,
  SocialLinkContent,
  TestimonialContent,
} from '@/lib/api/portfolio-content';

import { SkillsExperience } from './SkillsExperience';

const containerWidth =
  'mx-auto w-[min(1440px,calc(100%-112px))] max-[1020px]:w-[min(1440px,calc(100%-72px))] max-[760px]:w-[calc(100%-36px)] max-[420px]:w-[calc(100%-28px)]';

function formatDate(value?: string) {
  if (!value) return '';

  const date = new Date(
    /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T12:00:00` : value,
  );

  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat('en', {
        month: 'short',
        year: 'numeric',
      }).format(date);
}

function period(
  startDate?: string,
  endDate?: string,
  current = false,
) {
  const start = formatDate(startDate);
  const end = current ? 'Present' : formatDate(endDate);

  return [start, end].filter(Boolean).join(' — ');
}

function uniqueSkills(items: SkillContent[]) {
  return [
    ...new Map(
      items
        .filter((item) => item.name?.trim())
        .map((item) => [item.name.trim().toLowerCase(), item]),
    ).values(),
  ];
}

function SectionHeading({
  eyebrow,
  title,
  id,
  number,
}: {
  eyebrow: string;
  title: string;
  id: string;
  number: string;
}) {
  return (
    <header
      className="mb-10 flex items-end justify-between gap-6 max-[600px]:mb-7"
      data-reveal
    >
      <div>
        <p className="mb-4 flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f06445]">
          <span className="text-white/25">{number}</span>
          <span className="h-px w-7 bg-[#f06445]/50" />
          {eyebrow}
        </p>

        <h2
          className="m-0 text-[clamp(34px,5.5vw,68px)] font-extrabold leading-[0.94] tracking-[-0.075em]"
          id={id}
        >
          {title}
          <span className="text-[#f06445]">.</span>
        </h2>
      </div>
    </header>
  );
}

function SectionLink({
  href,
  children = 'View full profile',
}: {
  href: string;
  children?: string;
}) {
  return (
    <Link
      className="group inline-flex w-fit shrink-0 items-center gap-2 text-[10px] font-bold uppercase tracking-[0.08em] text-[#99958e] transition-colors duration-300 hover:text-[#f06445]"
      href={href}
    >
      {children}
      <ArrowUpRight
        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        size={14}
        aria-hidden="true"
      />
    </Link>
  );
}

function PreviewGroup({
  title,
  href,
  children,
}: {
  title: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <article
      className="min-w-0 py-6 first:pt-0 max-[640px]:py-5"
      data-reveal
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <h3 className="m-0 text-[16px] font-bold tracking-[-0.035em]">
          {title}
        </h3>
        <SectionLink href={href} />
      </div>

      <div className="min-w-0">{children}</div>
    </article>
  );
}

function PreviewLine({
  title,
  detail,
}: {
  title: string;
  detail?: string;
}) {
  return (
    <div className="py-2.5">
      <p className="m-0 wrap-break-word text-[13px] font-semibold text-[#e5e2dc]">
        {title}
      </p>

      {detail && (
        <p className="mb-0 mt-1 wrap-break-word text-[11px] leading-[1.7] text-[#918e87]">
          {detail}
        </p>
      )}
    </div>
  );
}

export function ProfileHero({
  profile,
}: {
  profile?: ProfileContent;
}) {
  const name = profile?.fullName?.trim() || 'Muhammad Bilal';
  const title = profile?.professionalTitle?.trim() || 'Full-stack AI Engineer';

  const introduction =
    profile?.shortIntroduction?.trim() ||
    profile?.heroContent?.trim() ||
    'I build thoughtful digital products, from the first interface to the systems behind it.';

  const image = profile?.profileImage?.trim() || '/images/profile.png';
  const availability = profile?.availabilityStatus?.trim();

  return (
    <section
      className={`${containerWidth} relative grid min-h-[min(740px,calc(100svh-78px))] grid-cols-[1.08fr_0.92fr] items-center gap-8 py-16 max-[760px]:min-h-0 max-[760px]:grid-cols-1 max-[760px]:gap-8 max-[760px]:py-12`}
      id="top"
      aria-labelledby="home-title"
    >
      {/* Introduction */}
      <div className="relative z-10 py-8 max-[760px]:py-0">
        <p
          className="mb-7 flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#a09c95]"
          data-motion="eyebrow"
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-[pulse_2.8s_ease-in-out_infinite] rounded-full bg-[#f06445]/50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#f06445]" />
          </span>
          {title}
        </p>

        <h1
          className="m-0 max-w-[850px] wrap-break-word text-[clamp(58px,8.5vw,122px)] font-black uppercase leading-[0.84] tracking-[-0.085em] max-[760px]:text-[clamp(54px,13vw,94px)]"
          id="home-title"
          data-motion="title"
        >
          {name}
          <span className="text-[#f06445]">.</span>
        </h1>

        <p
          className="my-8 max-w-[510px] text-[15px] leading-[1.9] text-[#b1aea8] max-[760px]:my-6 max-[760px]:text-[14px]"
          data-motion="copy"
        >
          {introduction}
        </p>

        {(profile?.location || availability) && (
          <div
            className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-3"
            data-motion="meta"
          >
            {profile?.location && (
              <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.08em] text-[#8c8982]">
                <MapPin size={13} className="text-[#f06445]" aria-hidden="true" />
                {profile.location}
              </span>
            )}

            {availability && (
              <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.08em] text-[#8c8982]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f06445]" aria-hidden="true" />
                {availability}
              </span>
            )}
          </div>
        )}

        <div
          className="flex flex-wrap items-center gap-3"
          data-motion="cta"
        >
          <Link
            className="group inline-flex min-h-12 items-center justify-center gap-5 bg-[#f06445] px-5 text-[10px] font-extrabold uppercase tracking-[0.07em] text-white transition-all duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#ff7654] hover:shadow-[0_12px_30px_rgba(240,100,69,0.22)] active:scale-[0.98]"
            href="/projects"
          >
            Explore my work
            <ArrowUpRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>

          <Link
            className="group inline-flex min-h-12 items-center justify-center gap-3 px-4 text-[10px] font-bold uppercase tracking-[0.07em] text-[#d3d0ca] transition-colors duration-[260ms] hover:text-[#f06445] active:scale-[0.98]"
            href="/about"
          >
            Full profile
            <ArrowUpRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>

          {profile?.resumeUrl && (
            <a
              className="group inline-flex min-h-12 items-center gap-1 px-2 text-[10px] font-bold uppercase tracking-[0.07em] text-[#918e87] transition-colors duration-[260ms] hover:text-white active:scale-[0.98]"
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          )}
        </div>
      </div>

      {/* Portrait */}
      <div
        className="relative isolate grid min-h-[500px] place-items-center max-[760px]:mt-2 max-[760px]:min-h-0 max-[760px]:h-[min(110vw,500px)]"
        data-motion="portrait"
      >
        <div
          className="relative grid h-full w-full place-items-center"
          data-float
        >
          {/* Ambient glow */}
          <div
            className="animate-ambient-breathe pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(98%,490px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_38%_34%,rgba(255,121,80,0.88),rgba(195,66,45,0.58)_48%,rgba(73,40,35,0.18)_75%,transparent_79%)]"
            aria-hidden="true"
          />

          {/* Outer orbital ring with orbiting accent dot */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(98%,490px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#f06445]/25"
            aria-hidden="true"
            data-spin
          >
            <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f06445] shadow-[0_0_20px_rgba(240,100,69,0.75)]" />
          </div>

          {/* Inner counter-rotating subtle ring */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(91%,455px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/[0.08]"
            aria-hidden="true"
            data-spin-reverse
          />

          <div className="relative aspect-square w-[min(86%,430px)] overflow-hidden rounded-full bg-[#45312c] shadow-[0_30px_90px_rgba(0,0,0,0.3)] max-[760px]:w-[84%]">
            <Image
              src={image}
              alt={`Portrait of ${name}`}
              fill
              priority
              sizes="(max-width: 760px) 82vw, 42vw"
              className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>

      {/* Subtle scroll cue on desktop */}
      <a
        href="#work"
        className="group absolute bottom-6 left-0 hidden items-center gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-[#77736d] transition-colors duration-200 hover:text-[#f06445] min-[900px]:inline-flex"
        aria-label="Scroll to selected work"
      >
        <span className="relative h-6 w-px overflow-hidden bg-white/15" aria-hidden="true">
          <span className="animate-scroll-line absolute inset-0 bg-[#f06445]" />
        </span>
        Scroll to explore
      </a>
    </section>
  );
}

export function HomeProfilePreviews({
  content,
}: {
  content: PortfolioContent;
}) {
  const hasContent = Boolean(
    content.skills.length ||
      content.services.length ||
      content.experience.length ||
      content.education.length ||
      content.certificates.length ||
      content.achievements.length ||
      content.testimonials.length ||
      content.socialLinks.length ||
      content.contact,
  );

  if (!hasContent) return null;

  return (
    <section
      className={`${containerWidth} py-20 max-[760px]:py-14`}
      aria-labelledby="profile-snapshot-title"
    >
      <div
        className="mb-9 flex items-end justify-between gap-5 max-[600px]:flex-col max-[600px]:items-start"
        data-reveal
      >
        <div>
          <p className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f06445]">
            Beyond the work
          </p>

          <h2
            className="m-0 max-w-[700px] text-[clamp(34px,5vw,62px)] font-extrabold leading-[0.95] tracking-[-0.07em]"
            id="profile-snapshot-title"
          >
            A little more
            <br className="max-[600px]:hidden" /> about me
            <span className="text-[#f06445]">.</span>
          </h2>
        </div>

        <SectionLink href="/about">Explore all</SectionLink>
      </div>

      <div className="grid grid-cols-2 gap-x-16 gap-y-3 max-[760px]:gap-x-9 max-[640px]:grid-cols-1">
        {(content.skills.length > 0 || content.services.length > 0) && (
          <PreviewGroup title="Expertise & services" href="/about#skills">
            {uniqueSkills(content.skills)
              .slice(0, 3)
              .map((skill) => (
                <PreviewLine
                  key={skill.id}
                  title={skill.name}
                  detail={skill.category}
                />
              ))}

            {content.services.slice(0, 2).map((service) => (
              <PreviewLine
                key={service.id}
                title={service.title}
                detail={service.description}
              />
            ))}
          </PreviewGroup>
        )}

        {(content.experience.length > 0 || content.education.length > 0) && (
          <PreviewGroup
            title="Experience & education"
            href="/about#experience"
          >
            {content.experience.slice(0, 2).map((item) => (
              <PreviewLine
                key={item.id}
                title={`${item.position} · ${item.company}`}
                detail={period(
                  item.startDate,
                  item.endDate,
                  item.currentlyWorking,
                )}
              />
            ))}

            {content.education.slice(0, 1).map((item) => (
              <PreviewLine
                key={item.id}
                title={`${item.degree} · ${item.institution}`}
                detail={item.fieldOfStudy}
              />
            ))}
          </PreviewGroup>
        )}

        {(content.certificates.length > 0 ||
          content.achievements.length > 0) && (
          <PreviewGroup title="Recognition" href="/about#certificates">
            {content.certificates.slice(0, 2).map((item) => (
              <PreviewLine
                key={item.id}
                title={item.title}
                detail={item.issuingOrganization}
              />
            ))}

            {content.achievements.slice(0, 1).map((item) => (
              <PreviewLine
                key={item.id}
                title={item.title}
                detail={item.organization}
              />
            ))}
          </PreviewGroup>
        )}

        {(content.testimonials.length > 0 ||
          content.socialLinks.length > 0 ||
          content.contact) && (
          <PreviewGroup
            title="Kind words & around the web"
            href={
              content.testimonials.length
                ? '/about#testimonials'
                : content.socialLinks.length
                  ? '/about#social-links'
                  : '/contact'
            }
          >
            {content.testimonials.slice(0, 1).map((item) => (
              <PreviewLine
                key={item.id}
                title={item.clientName}
                detail={`“${item.content}”`}
              />
            ))}

            {content.socialLinks.slice(0, 3).map((item) => (
              <a
                className="group inline-flex min-h-9 items-center gap-2 py-2 text-[11px] font-semibold text-[#c5c2bc] transition-colors duration-300 hover:text-[#f06445]"
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.label || item.platform}
                <ArrowUpRight
                  size={12}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            ))}

            {content.contact && (
              <>
                <PreviewLine
                  title={
                    content.contact.headline ||
                    (content.contact.currentlyWorking
                      ? 'Currently working'
                      : 'Open to a conversation')
                  }
                  detail={
                    content.contact.availabilityMessage ||
                    content.contact.intro
                  }
                />
                <SectionLink href="/contact">Contact me</SectionLink>
              </>
            )}
          </PreviewGroup>
        )}
      </div>
    </section>
  );
}

function CareerEntry({ item }: { item: ExperienceContent }) {
  return (
    <article
      className="grid grid-cols-[minmax(140px,.4fr)_minmax(0,1fr)] gap-10 py-7 max-[640px]:grid-cols-1 max-[640px]:gap-3"
      data-reveal
    >
      <p className="m-0 pt-1 font-mono text-[10px] uppercase tracking-[0.06em] text-[#918e87]">
        {period(item.startDate, item.endDate, item.currentlyWorking) ||
          item.employmentType ||
          'Experience'}
      </p>

      <div className="min-w-0">
        <h3 className="m-0 wrap-break-word text-[22px] font-bold tracking-[-0.045em]">
          {item.position}
        </h3>

        <p className="mb-0 mt-2 text-[13px] text-[#f06445]">
          {item.company}
          {item.location ? ` · ${item.location}` : ''}
        </p>

        {item.description && (
          <p className="mb-0 mt-4 max-w-[720px] text-[13px] leading-[1.85] text-[#aaa7a1]">
            {item.description}
          </p>
        )}

        {item.responsibilities && item.responsibilities.length > 0 && (
          <ul className="mt-4 list-disc space-y-2 pl-4 text-[12px] leading-[1.75] text-[#aaa7a1]">
            {item.responsibilities.map((responsibility) => (
              <li key={responsibility}>{responsibility}</li>
            ))}
          </ul>
        )}

        {item.technologies && item.technologies.length > 0 && (
          <p className="mb-0 mt-4 text-[10px] leading-6 text-[#85827d]">
            {item.technologies.join(' · ')}
          </p>
        )}
      </div>
    </article>
  );
}

function EducationEntry({ item }: { item: EducationContent }) {
  return (
    <article
      className="grid grid-cols-[minmax(140px,.4fr)_minmax(0,1fr)] gap-10 py-6 max-[640px]:grid-cols-1 max-[640px]:gap-3"
      data-reveal
    >
      <p className="m-0 pt-1 font-mono text-[10px] uppercase tracking-[0.06em] text-[#918e87]">
        {period(item.startDate, item.endDate) || item.grade || 'Education'}
      </p>

      <div>
        <h3 className="m-0 text-[20px] font-bold tracking-[-0.04em]">
          {item.degree}
          {item.fieldOfStudy ? `, ${item.fieldOfStudy}` : ''}
        </h3>

        <p className="mb-0 mt-2 text-[13px] text-[#f06445]">
          {item.institution}
          {item.grade ? ` · ${item.grade}` : ''}
        </p>

        {item.description && (
          <p className="mb-0 mt-4 text-[13px] leading-[1.8] text-[#aaa7a1]">
            {item.description}
          </p>
        )}
      </div>
    </article>
  );
}

function RecognitionEntry({
  item,
  kind,
}: {
  item: CertificateContent | AchievementContent;
  kind: 'certificate' | 'achievement';
}) {
  const certificate =
    kind === 'certificate' ? (item as CertificateContent) : undefined;

  const achievement =
    kind === 'achievement' ? (item as AchievementContent) : undefined;

  const organization =
    certificate?.issuingOrganization || achievement?.organization;

  const date = certificate?.issueDate || achievement?.date;

  const link =
    certificate?.verificationUrl ||
    certificate?.assetUrl ||
    achievement?.imageUrl;

  return (
    <article
      className="flex min-w-0 items-start justify-between gap-5 py-6"
      data-reveal
    >
      <div className="min-w-0">
        <p className="m-0 font-mono text-[9px] uppercase tracking-[0.09em] text-[#f06445]">
          {[organization, formatDate(date)].filter(Boolean).join(' · ')}
        </p>

        <h3 className="mb-0 mt-3 wrap-break-word text-[18px] font-bold tracking-[-0.035em]">
          {item.title}
        </h3>

        {item.description && (
          <p className="mb-0 mt-3 max-w-[620px] text-[12px] leading-[1.8] text-[#9c9b98]">
            {item.description}
          </p>
        )}

        {certificate?.credentialId && (
          <p className="mb-0 mt-3 font-mono text-[9px] text-[#85827d]">
            Credential {certificate.credentialId}
          </p>
        )}

        {certificate?.expirationDate && (
          <p className="mb-0 mt-1 text-[10px] text-[#85827d]">
            Expires {formatDate(certificate.expirationDate)}
          </p>
        )}
      </div>

      {link && (
        <a
          className="group flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#918e87] transition-all duration-300 hover:-translate-y-1 hover:bg-[#f06445]/10 hover:text-[#f06445]"
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${item.title}`}
        >
          <ArrowUpRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      )}
    </article>
  );
}

function ServiceEntry({ item }: { item: ServiceContent }) {
  return (
    <article className="py-6" data-reveal>
      <h3 className="m-0 text-[20px] font-bold tracking-[-0.04em]">
        {item.title}
      </h3>

      {item.description && (
        <p className="mb-0 mt-3 max-w-[720px] text-[13px] leading-[1.85] text-[#aaa7a1]">
          {item.description}
        </p>
      )}

      {item.features && item.features.length > 0 && (
        <ul className="mt-4 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-[11px] text-[#8e8b86]">
          {item.features.map((feature) => (
            <li key={feature} className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-[#f06445]" />
              {feature}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

function TestimonialEntry({ item }: { item: TestimonialContent }) {
  return (
    <figure className="m-0 py-8" data-reveal>
      <span
        className="font-serif text-[60px] leading-none text-[#f06445]/70"
        aria-hidden="true"
      >
        “
      </span>

      <blockquote className="-mt-2 m-0 max-w-[900px] text-[clamp(19px,2.5vw,28px)] leading-[1.55] tracking-[-0.025em] text-[#dedbd5]">
        {item.content}
      </blockquote>

      <figcaption className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[9px] uppercase tracking-[0.08em] text-[#9c9b98]">
        <span className="font-bold text-[#f06445]">{item.clientName}</span>
        {item.designation && ` · ${item.designation}`}
        {item.company && ` · ${item.company}`}
        {typeof item.rating === 'number' && ` · Rating ${item.rating}`}
      </figcaption>
    </figure>
  );
}

function getSocialIcon(platform: string) {
  const normalized = platform.toLowerCase();

  if (normalized.includes('github')) return SiGithub;
  if (normalized.includes('linkedin')) return FaLinkedinIn;
  if (normalized.includes('instagram')) return SiInstagram;
  if (normalized.includes('youtube')) return SiYoutube;
  if (normalized.includes('facebook')) return SiFacebook;

  return Globe;
}

function SocialLinks({ items }: { items: SocialLinkContent[] }) {
  return (
    <div className="flex flex-wrap gap-3 py-5">
      {items.map((item) => {
        const Icon = getSocialIcon(item.platform || '');

        return (
          <a
            key={item.id}
            className="group inline-flex min-h-11 items-center gap-3 rounded-full bg-white/[0.035] px-4 text-[11px] font-semibold text-[#bdb9b2] transition-all duration-300 hover:-translate-y-1 hover:bg-[#f06445]/10 hover:text-[#f06445] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445]"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${item.label || item.platform}`}
          >
            <Icon
              size={16}
              strokeWidth={1.7}
              className="transition-transform duration-300 group-hover:scale-110"
            />
            {item.label || item.platform}
            <ArrowUpRight
              size={12}
              className="opacity-50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
            />
          </a>
        );
      })}
    </div>
  );
}

export function FullProfileSections({
  content,
}: {
  content: PortfolioContent;
}) {
  return (
    <div className={`${containerWidth} pb-24`}>
      <section
        className="py-12 max-[760px]:py-9"
        id="skills"
        aria-labelledby="skills-title"
      >
        <SectionHeading
          number="01"
          eyebrow="Capabilities"
          title="Skills"
          id="skills-title"
        />

        <SkillsExperience
          items={uniqueSkills(content.skills)}
          unavailable={content.skillsLoadError}
        />
      </section>

      {content.services.length > 0 && (
        <section
          className="py-12 max-[760px]:py-9"
          id="services"
          aria-labelledby="services-title"
        >
          <SectionHeading
            number="02"
            eyebrow="What I offer"
            title="Services"
            id="services-title"
          />

          {content.services.map((item) => (
            <ServiceEntry key={item.id} item={item} />
          ))}
        </section>
      )}

      {content.experience.length > 0 && (
        <section
          className="py-12 max-[760px]:py-9"
          id="experience"
          aria-labelledby="experience-title"
        >
          <SectionHeading
            number="03"
            eyebrow="Career"
            title="Experience"
            id="experience-title"
          />

          {content.experience.map((item) => (
            <CareerEntry key={item.id} item={item} />
          ))}
        </section>
      )}

      {content.education.length > 0 && (
        <section
          className="py-12 max-[760px]:py-9"
          id="education"
          aria-labelledby="education-title"
        >
          <SectionHeading
            number="04"
            eyebrow="Learning"
            title="Education"
            id="education-title"
          />

          {content.education.map((item) => (
            <EducationEntry key={item.id} item={item} />
          ))}
        </section>
      )}

      {(content.certificates.length > 0 ||
        content.achievements.length > 0) && (
        <section
          className="py-12 max-[760px]:py-9"
          id="certificates"
          aria-labelledby="recognition-title"
        >
          <SectionHeading
            number="05"
            eyebrow="Milestones"
            title="Recognition"
            id="recognition-title"
          />

          {content.certificates.map((item) => (
            <RecognitionEntry
              key={item.id}
              item={item}
              kind="certificate"
            />
          ))}

          {content.achievements.map((item) => (
            <RecognitionEntry
              key={item.id}
              item={item}
              kind="achievement"
            />
          ))}
        </section>
      )}

      {content.testimonials.length > 0 && (
        <section
          className="py-12 max-[760px]:py-9"
          id="testimonials"
          aria-labelledby="testimonials-title"
        >
          <SectionHeading
            number="06"
            eyebrow="Words from others"
            title="Testimonials"
            id="testimonials-title"
          />

          {content.testimonials.map((item) => (
            <TestimonialEntry key={item.id} item={item} />
          ))}
        </section>
      )}

      {content.socialLinks.length > 0 && (
        <section
          className="py-12 max-[760px]:py-9"
          id="social-links"
          aria-labelledby="social-title"
        >
          <SectionHeading
            number="07"
            eyebrow="Elsewhere"
            title="Find me online"
            id="social-title"
          />

          <SocialLinks items={content.socialLinks} />
        </section>
      )}
    </div>
  );
}
