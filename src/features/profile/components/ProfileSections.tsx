import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';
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

const containerWidth = 'mx-auto w-[min(1440px,calc(100%-112px))] max-[1020px]:w-[min(1440px,calc(100%-72px))] max-[760px]:w-[calc(100%-36px)] max-[420px]:w-[calc(100%-28px)]';

function formatDate(value?: string) {
  if (!value) return '';
  const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T12:00:00` : value);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(date);
}

function period(startDate?: string, endDate?: string, current = false) {
  const start = formatDate(startDate);
  const end = current ? 'Present' : formatDate(endDate);
  return [start, end].filter(Boolean).join(' — ');
}

function SectionHeading({ eyebrow, title, id }: { eyebrow: string; title: string; id: string }) {
  return (
    <header className="mb-8 flex items-end justify-between gap-5 border-b border-[rgba(244,242,238,0.16)] pb-4 max-[600px]:items-start" data-reveal>
      <div>
        <p className="mb-3 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#f06445]">{eyebrow}</p>
        <h2 className="m-0 text-[clamp(30px,5vw,58px)] font-extrabold leading-[0.98] tracking-[-0.065em]" id={id}>{title}<span className="text-[#f06445]">.</span></h2>
      </div>
    </header>
  );
}

function SectionLink({ href, children = 'View full profile' }: { href: string; children?: string }) {
  return (
    <Link className="group inline-flex w-fit items-center gap-2 text-[10px] font-bold uppercase tracking-[0.08em] text-[#9c9b98] transition-colors hover:text-[#f4f2ee]" href={href}>
      {children}<ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={14} aria-hidden="true" />
    </Link>
  );
}

function PreviewGroup({ title, href, children }: { title: string; href: string; children: React.ReactNode }) {
  return (
    <article className="flex min-w-0 flex-col border-t border-[rgba(244,242,238,0.16)] py-5" data-reveal>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="m-0 text-[17px] font-bold tracking-[-0.035em]">{title}</h3>
        <SectionLink href={href} />
      </div>
      <div className="min-w-0 flex-1">{children}</div>
    </article>
  );
}

function PreviewLine({ title, detail }: { title: string; detail?: string }) {
  return (
    <div className="border-b border-[rgba(244,242,238,0.08)] py-2.5 last:border-0">
      <p className="m-0 wrap-break-word text-[13px] font-semibold text-[#e5e2dc]">{title}</p>
      {detail && <p className="mb-0 mt-1 wrap-break-word text-[11px] leading-[1.6] text-[#9c9b98]">{detail}</p>}
    </div>
  );
}

function uniqueSkills(items: SkillContent[]) {
  return [...new Map(items.map((item) => [item.name.trim().toLowerCase(), item])).values()];
}

export function ProfileHero({ profile }: { profile?: ProfileContent }) {
  const name = profile?.fullName?.trim() || 'Muhammad Bilal';
  const title = profile?.professionalTitle?.trim() || 'Full-stack AI Engineer';
  const introduction = profile?.shortIntroduction?.trim() || profile?.heroContent?.trim() || 'I build thoughtful digital products, from the first interface to the systems behind it.';
  const image = profile?.profileImage?.trim() || '/images/profile.png';
  const availability = profile?.availabilityStatus?.trim();

  return (
    <section className={`${containerWidth} relative grid min-h-[min(700px,calc(100svh-79px))] grid-cols-[minmax(0,1.06fr)_minmax(320px,0.94fr)] items-center gap-0 py-12 max-[760px]:min-h-0 max-[760px]:grid-cols-1 max-[760px]:py-13.5`} id="top" aria-labelledby="home-title">
      <div className="relative z-2 py-8 pb-12 max-[760px]:p-0">
        <p className="mb-5 flex items-center gap-2.5 font-mono text-[10px] font-semibold uppercase leading-normal tracking-[0.11em] text-[#9c9b98]" data-motion="eyebrow">
          <span className="h-1.75 w-1.75 shrink-0 bg-[#f06445]" aria-hidden="true" />{title}
        </p>
        <h1 className="m-0 max-w-195 wrap-break-word text-[clamp(58px,8.5vw,120px)] font-black uppercase leading-[0.86] tracking-[-0.08em] max-[760px]:text-[clamp(52px,13vw,90px)]" id="home-title" data-motion="title">
          {name}<span className="text-[#f06445]">.</span>
        </h1>
        <p className="my-7 max-w-125 text-[15px] leading-[1.8] text-[#b1afaa] max-[760px]:text-[14px]" data-motion="copy">{introduction}</p>
        {(profile?.location || availability) && <p className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[9px] uppercase tracking-[0.08em] text-[#85837f]">
          {profile?.location && <span className="inline-flex items-center gap-1.5"><MapPin size={13} aria-hidden="true" />{profile.location}</span>}
          {availability && <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#f06445]" aria-hidden="true" />{availability}</span>}
        </p>}
        <div className="flex flex-wrap items-center gap-3" data-motion="cta">
          <Link className="inline-flex min-h-11 items-center justify-center gap-4 bg-[#f06445] px-4 text-[10px] font-extrabold uppercase tracking-[0.06em] transition duration-200 hover:-translate-y-0.5 hover:bg-[#ff7654]" href="/projects">Explore my work <ArrowUpRight size={15} aria-hidden="true" /></Link>
          <Link className="inline-flex min-h-11 items-center justify-center gap-2 border border-[rgba(244,242,238,0.2)] px-4 text-[10px] font-bold uppercase tracking-[0.06em] text-[#dedbd5] transition-colors hover:border-[#f06445]" href="/about">Full profile <ArrowUpRight size={14} aria-hidden="true" /></Link>
          {profile?.resumeUrl && <a className="inline-flex min-h-11 items-center px-2 text-[10px] font-bold uppercase tracking-[0.06em] text-[#9c9b98] transition-colors hover:text-[#f4f2ee]" href={profile.resumeUrl} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={14} className="ml-1" aria-hidden="true" /></a>}
        </div>
      </div>

      <div className="relative isolate grid min-h-117.5 items-center justify-items-center max-[760px]:mt-8 max-[760px]:h-[min(110vw,500px)] max-[760px]:min-h-0" data-motion="portrait">
        <div className="absolute left-1/2 top-1/2 z-[-1] aspect-square w-[min(98%,480px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(240,100,69,0.26)] bg-[radial-gradient(circle_at_34%_28%,rgba(255,121,80,0.9),rgba(195,66,45,0.78)_48%,rgba(73,40,35,0.34)_77%,transparent_79%)]" aria-hidden="true" />
        <div className="relative aspect-square w-[min(86%,430px)] overflow-hidden rounded-full border border-[rgba(244,242,238,0.18)] bg-[#45312c] shadow-[0_24px_70px_rgba(0,0,0,0.28)] max-[760px]:w-[86%]">
          <Image src={image} alt={`Portrait of ${name}`} fill priority sizes="(max-width: 760px) 82vw, 42vw" unoptimized className="object-cover object-center" />
        </div>
      </div>
    </section>
  );
}

export function HomeProfilePreviews({ content }: { content: PortfolioContent }) {
  const hasContent = Boolean(content.skills.length || content.services.length || content.experience.length || content.education.length || content.certificates.length || content.achievements.length || content.testimonials.length || content.socialLinks.length || content.contact);
  if (!hasContent) return null;

  return (
    <section className={`${containerWidth} py-18 max-[760px]:py-14`} aria-labelledby="profile-snapshot-title">
      <div className="mb-6 flex items-end justify-between gap-4" data-reveal>
        <div>
          <p className="mb-3 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#f06445]">Beyond the work</p>
          <h2 className="m-0 text-[clamp(32px,5vw,60px)] font-extrabold leading-[0.98] tracking-[-0.065em]" id="profile-snapshot-title">A little more about me<span className="text-[#f06445]">.</span></h2>
        </div>
        <SectionLink href="/about">Explore all</SectionLink>
      </div>

      <div className="grid grid-cols-2 gap-x-10 gap-y-2 max-[640px]:grid-cols-1 max-[640px]:gap-x-0">
        {(content.skills.length > 0 || content.services.length > 0) && <PreviewGroup title="Expertise & services" href="/about#skills">
          {uniqueSkills(content.skills).slice(0, 3).map((skill) => <PreviewLine key={skill.id} title={skill.name} detail={skill.category} />)}
          {content.services.slice(0, 2).map((service) => <PreviewLine key={service.id} title={service.title} detail={service.description} />)}
        </PreviewGroup>}

        {(content.experience.length > 0 || content.education.length > 0) && <PreviewGroup title="Experience & education" href="/about#experience">
          {content.experience.slice(0, 2).map((item) => <PreviewLine key={item.id} title={`${item.position} · ${item.company}`} detail={period(item.startDate, item.endDate, item.currentlyWorking)} />)}
          {content.education.slice(0, 1).map((item) => <PreviewLine key={item.id} title={`${item.degree} · ${item.institution}`} detail={item.fieldOfStudy} />)}
        </PreviewGroup>}

        {(content.certificates.length > 0 || content.achievements.length > 0) && <PreviewGroup title="Recognition" href="/about#certificates">
          {content.certificates.slice(0, 2).map((item) => <PreviewLine key={item.id} title={item.title} detail={item.issuingOrganization} />)}
          {content.achievements.slice(0, 1).map((item) => <PreviewLine key={item.id} title={item.title} detail={item.organization} />)}
        </PreviewGroup>}

        {(content.testimonials.length > 0 || content.socialLinks.length > 0 || content.contact) && <PreviewGroup title="Kind words & around the web" href={content.testimonials.length ? '/about#testimonials' : content.socialLinks.length ? '/about#social-links' : '/contact'}>
          {content.testimonials.slice(0, 1).map((item) => <PreviewLine key={item.id} title={item.clientName} detail={`“${item.content}”`} />)}
          {content.socialLinks.slice(0, 3).map((item) => <a className="inline-flex min-h-9 items-center gap-1.5 border-b border-[rgba(244,242,238,0.08)] text-[11px] font-semibold text-[#d3d0ca] transition-colors hover:text-[#f06445]" key={item.id} href={item.url} target="_blank" rel="noreferrer">{item.label || item.platform}<ArrowUpRight size={12} aria-hidden="true" /></a>)}
          {content.contact && <><PreviewLine title={content.contact.headline || (content.contact.currentlyWorking ? 'Currently working' : 'Open to a conversation')} detail={content.contact.availabilityMessage || content.contact.intro} /><SectionLink href="/contact">Contact me</SectionLink></>}
        </PreviewGroup>}
      </div>
    </section>
  );
}

function SkillList({ items }: { items: SkillContent[] }) {
  const skills = uniqueSkills(items);
  const initialSkills = skills.slice(0, 16);
  const additionalSkills = skills.slice(16);
  const renderSkills = (values: SkillContent[]) => <ul className="m-0 flex list-none flex-wrap gap-2 p-0">{values.map((item) => <li className="border border-[rgba(244,242,238,0.15)] px-3 py-2 text-[12px] text-[#dedbd5] transition-colors hover:border-[#f06445]" key={item.id}>{item.name}{item.category && <span className="ml-2 text-[10px] text-[#8e8b86]">{item.category}</span>}{typeof item.proficiency === 'number' && <span className="ml-2 font-mono text-[9px] text-[#f06445]">{item.proficiency}%</span>}</li>)}</ul>;

  return <div data-reveal>
    {renderSkills(initialSkills)}
    {additionalSkills.length > 0 && <details className="mt-5 border-t border-[rgba(244,242,238,0.12)] pt-3">
      <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-4 text-[10px] font-bold uppercase tracking-[0.07em] text-[#9c9b98] transition-colors hover:text-[#f4f2ee] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445]">
        Show all {skills.length} unique skills <span className="font-mono text-[#f06445]">{additionalSkills.length} more</span>
      </summary>
      <div className="pt-4">{renderSkills(additionalSkills)}</div>
    </details>}
  </div>;
}

function CareerEntry({ item }: { item: ExperienceContent }) {
  return <article className="grid grid-cols-[minmax(140px,.45fr)_minmax(0,1fr)] gap-8 border-t border-[rgba(244,242,238,0.12)] py-6 max-[640px]:grid-cols-1 max-[640px]:gap-3" data-reveal>
    <p className="m-0 font-mono text-[10px] uppercase tracking-[0.06em] text-[#9c9b98]">{period(item.startDate, item.endDate, item.currentlyWorking) || item.employmentType || 'Experience'}</p>
    <div className="min-w-0">
      <h3 className="m-0 wrap-break-word text-[20px] font-bold tracking-[-0.04em]">{item.position}</h3>
      <p className="mb-0 mt-1 text-[13px] text-[#f06445]">{item.company}{item.location ? ` · ${item.location}` : ''}</p>
      {item.description && <p className="mb-0 mt-4 max-w-180 text-[13px] leading-[1.75] text-[#aaa7a1]">{item.description}</p>}
      {item.responsibilities && item.responsibilities.length > 0 && <ul className="mt-3 list-disc space-y-1 pl-4 text-[12px] leading-[1.7] text-[#aaa7a1]">{item.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}</ul>}
      {item.technologies && item.technologies.length > 0 && <p className="mb-0 mt-3 text-[10px] leading-5 text-[#85827d]">{item.technologies.join(' · ')}</p>}
    </div>
  </article>;
}

function EducationEntry({ item }: { item: EducationContent }) {
  return <article className="grid grid-cols-[minmax(140px,.45fr)_minmax(0,1fr)] gap-8 border-t border-[rgba(244,242,238,0.12)] py-5 max-[640px]:grid-cols-1 max-[640px]:gap-2" data-reveal>
    <p className="m-0 font-mono text-[10px] uppercase tracking-[0.06em] text-[#9c9b98]">{period(item.startDate, item.endDate) || item.grade || 'Education'}</p>
    <div><h3 className="m-0 text-[18px] font-bold tracking-[-0.035em]">{item.degree}{item.fieldOfStudy ? `, ${item.fieldOfStudy}` : ''}</h3><p className="mb-0 mt-1 text-[13px] text-[#f06445]">{item.institution}{item.grade ? ` · ${item.grade}` : ''}</p>{item.description && <p className="mb-0 mt-3 text-[13px] leading-[1.7] text-[#aaa7a1]">{item.description}</p>}</div>
  </article>;
}

function RecognitionEntry({ item, kind }: { item: CertificateContent | AchievementContent; kind: 'certificate' | 'achievement' }) {
  const title = item.title;
  const organization = kind === 'certificate' ? (item as CertificateContent).issuingOrganization : (item as AchievementContent).organization;
  const date = kind === 'certificate' ? (item as CertificateContent).issueDate : (item as AchievementContent).date;
  const description = item.description;
  const certificate = kind === 'certificate' ? item as CertificateContent : undefined;
  const link = certificate ? certificate.verificationUrl || certificate.assetUrl : (item as AchievementContent).imageUrl;
  return <article className="flex min-w-0 items-start justify-between gap-5 border-t border-[rgba(244,242,238,0.12)] py-5" data-reveal>
    <div className="min-w-0"><p className="m-0 font-mono text-[9px] uppercase tracking-[0.08em] text-[#f06445]">{[organization, formatDate(date)].filter(Boolean).join(' · ')}</p><h3 className="mb-0 mt-2 wrap-break-word text-[17px] font-bold tracking-[-0.03em]">{title}</h3>{description && <p className="mb-0 mt-2 max-w-155 text-[12px] leading-[1.7] text-[#9c9b98]">{description}</p>}{certificate?.credentialId && <p className="mb-0 mt-2 font-mono text-[9px] text-[#85827d]">Credential {certificate.credentialId}</p>}{certificate?.expirationDate && <p className="mb-0 mt-1 text-[10px] text-[#85827d]">Expires {formatDate(certificate.expirationDate)}</p>}</div>
    {link && <a className="shrink-0 p-1 text-[#9c9b98] transition-colors hover:text-[#f06445]" href={link} target="_blank" rel="noreferrer" aria-label={`Open ${title}`}><ArrowUpRight size={17} /></a>}
  </article>;
}

function ServiceEntry({ item }: { item: ServiceContent }) {
  return <article className="border-t border-[rgba(244,242,238,0.12)] py-5" data-reveal><h3 className="m-0 text-[19px] font-bold tracking-[-0.04em]">{item.title}</h3>{item.description && <p className="mb-0 mt-2 max-w-180 text-[13px] leading-[1.75] text-[#aaa7a1]">{item.description}</p>}{item.features && item.features.length > 0 && <ul className="mt-3 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 text-[11px] text-[#8e8b86]">{item.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>}</article>;
}

function TestimonialEntry({ item }: { item: TestimonialContent }) {
  return <figure className="m-0 border-t border-[rgba(244,242,238,0.12)] py-6" data-reveal><blockquote className="m-0 max-w-212.5 text-[clamp(18px,2.4vw,25px)] leading-[1.55] tracking-tight text-[#dedbd5]">“{item.content}”</blockquote><figcaption className="mt-5 font-mono text-[9px] uppercase tracking-[0.08em] text-[#9c9b98]">{item.clientName}{item.designation ? ` · ${item.designation}` : ''}{item.company ? `, ${item.company}` : ''}{typeof item.rating === 'number' ? ` · Rating ${item.rating}` : ''}</figcaption></figure>;
}

function SocialLinks({ items }: { items: SocialLinkContent[] }) {
  return <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 border-t border-[rgba(244,242,238,0.12)] py-5 pl-0">{items.map((item) => <li key={item.id}><a className="group inline-flex items-center gap-1.5 py-2 text-[12px] font-semibold text-[#c5c2bc] transition-colors hover:text-[#f06445]" href={item.url} target="_blank" rel="noreferrer">{item.label || item.platform}<ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={13} aria-hidden="true" /></a></li>)}</ul>;
}

export function FullProfileSections({ content }: { content: PortfolioContent }) {
  return <div className={`${containerWidth} pb-24`}>
    {content.skills.length > 0 && <section className="py-10" id="skills" aria-labelledby="skills-title"><SectionHeading eyebrow="01 / Capabilities" title="Skills" id="skills-title" /><SkillList items={content.skills} /></section>}
    {content.services.length > 0 && <section className="py-10" id="services" aria-labelledby="services-title"><SectionHeading eyebrow="02 / What I offer" title="Services" id="services-title" />{content.services.map((item) => <ServiceEntry key={item.id} item={item} />)}</section>}
    {content.experience.length > 0 && <section className="py-10" id="experience" aria-labelledby="experience-title"><SectionHeading eyebrow="03 / Career" title="Experience" id="experience-title" />{content.experience.map((item) => <CareerEntry key={item.id} item={item} />)}</section>}
    {content.education.length > 0 && <section className="py-10" id="education" aria-labelledby="education-title"><SectionHeading eyebrow="04 / Learning" title="Education" id="education-title" />{content.education.map((item) => <EducationEntry key={item.id} item={item} />)}</section>}
    {(content.certificates.length > 0 || content.achievements.length > 0) && <section className="py-10" id="certificates" aria-labelledby="recognition-title"><SectionHeading eyebrow="05 / Milestones" title="Recognition" id="recognition-title" />{content.certificates.map((item) => <RecognitionEntry key={item.id} item={item} kind="certificate" />)}{content.achievements.map((item) => <RecognitionEntry key={item.id} item={item} kind="achievement" />)}</section>}
    {content.testimonials.length > 0 && <section className="py-10" id="testimonials" aria-labelledby="testimonials-title"><SectionHeading eyebrow="06 / Words from others" title="Testimonials" id="testimonials-title" />{content.testimonials.map((item) => <TestimonialEntry key={item.id} item={item} />)}</section>}
    {content.socialLinks.length > 0 && <section className="py-10" id="social-links" aria-labelledby="social-title"><SectionHeading eyebrow="07 / Elsewhere" title="Find me online" id="social-title" /><SocialLinks items={content.socialLinks} /></section>}
  </div>;
}