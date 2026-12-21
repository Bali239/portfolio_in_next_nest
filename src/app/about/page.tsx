import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { SiteNav } from '@/components/layout/SiteNav';
import { FullProfileSections } from '@/features/profile/components/ProfileSections';
import { getPortfolioContent } from '@/lib/api/portfolio-content';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'About | Muhammad Bilal',
  description: 'Explore Muhammad Bilal’s skills, experience, education, services, certificates, and achievements.',
};

const containerWidth = 'mx-auto w-[min(1440px,calc(100%-112px))] max-[1020px]:w-[min(1440px,calc(100%-72px))] max-[760px]:w-[calc(100%-36px)] max-[420px]:w-[calc(100%-28px)]';

export default async function AboutPage() {
  const content = await getPortfolioContent();
  const profile = content.profile;
  const name = profile?.fullName?.trim() || 'Muhammad Bilal';
  const heading = profile?.shortIntroduction?.trim() || `A little about ${name}`;
  const biography = profile?.biography?.trim() || profile?.aboutContent?.trim() || 'I enjoy turning ideas into useful digital products, working across the interface, application logic, and the systems that bring them together.';
  const sections = [
    content.skills.length > 0 && { id: 'skills', label: 'Skills' },
    content.services.length > 0 && { id: 'services', label: 'Services' },
    content.experience.length > 0 && { id: 'experience', label: 'Experience' },
    content.education.length > 0 && { id: 'education', label: 'Education' },
    (content.certificates.length > 0 || content.achievements.length > 0) && { id: 'certificates', label: 'Recognition' },
    content.testimonials.length > 0 && { id: 'testimonials', label: 'Testimonials' },
    content.socialLinks.length > 0 && { id: 'social-links', label: 'Elsewhere' },
  ].filter((section): section is { id: string; label: string } => Boolean(section));

  return (
    <main>
      <div className={containerWidth}><SiteNav /></div>
      <article>
        <header className={`${containerWidth} pb-14 pt-[clamp(54px,9vw,112px)]`}>
          <p className="mb-5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#f06445]" data-motion="eyebrow">A little about me</p>
          <h1 className="m-0 max-w-212.5 wrap-break-word text-[clamp(44px,7vw,92px)] font-extrabold leading-[0.92] tracking-[-0.075em]" data-motion="title">{heading}<span className="text-[#f06445]">.</span></h1>
          <p className="mb-0 mt-7 max-w-180 text-[15px] leading-[1.85] text-[#aaa7a1]" data-motion="copy">{biography}</p>
          {profile?.aboutContent?.trim() && profile.aboutContent.trim() !== biography && <p className="mb-0 mt-4 max-w-180 whitespace-pre-line text-[14px] leading-[1.85] text-[#aaa7a1]" data-reveal>{profile.aboutContent.trim()}</p>}
          {(profile?.location || profile?.availabilityStatus) && <p className="mb-0 mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[9px] uppercase tracking-[0.08em] text-[#85837f]" data-reveal>
            {profile.location && <span className="inline-flex items-center gap-1.5"><MapPin size={13} aria-hidden="true" />{profile.location}</span>}
            {profile.availabilityStatus && <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#f06445]" aria-hidden="true" />{profile.availabilityStatus}</span>}
          </p>}
          {sections.length > 0 && <nav className="mt-9 flex flex-wrap gap-x-5 gap-y-2 border-y border-[rgba(244,242,238,0.14)] py-3" aria-label="Profile sections" data-reveal>
            {sections.map((section) => <a className="py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-[#9c9b98] transition-colors hover:text-[#f06445]" href={`#${section.id}`} key={section.id}>{section.label}</a>)}
          </nav>}
        </header>

        <FullProfileSections content={content} />

        <section className={`${containerWidth} mb-16 flex flex-wrap items-center justify-between gap-5 border-y border-[rgba(244,242,238,0.16)] py-8`} aria-label="Contact Bilal" data-reveal>
          <div className="max-w-155">
            <p className="mb-2 font-mono text-[9px] uppercase tracking-widest text-[#f06445]">{content.contact?.currentlyWorking ? 'Currently working' : 'Open to a conversation'}</p>
            <h2 className="m-0 text-[clamp(22px,3vw,34px)] font-bold leading-tight tracking-[-0.045em]">{content.contact?.availabilityMessage || 'Have a project or opportunity in mind?'}</h2>
            {(content.contact?.currentRole || content.contact?.currentCompany) && <p className="mb-0 mt-2 text-[12px] text-[#9c9b98]">{[content.contact.currentRole, content.contact.currentCompany].filter(Boolean).join(' · ')}</p>}
          </div>
          <Link className="group inline-flex min-h-11 items-center gap-2 bg-[#f06445] px-4 text-[10px] font-bold uppercase tracking-[0.06em] text-[#171717] transition-colors hover:bg-[#ff7654]" href="/contact">Contact me <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={14} aria-hidden="true" /></Link>
        </section>
      </article>
    </main>
  );
}