import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { AchievementContent, CertificateContent } from '@/lib/api/portfolio-content';
import { achievementImage, certificateImage, formatDate, hasText, isSafeHref } from './about-utils';
import { SectionHeading } from './SectionHeading';

function RecognitionEntry({ item, image, organization, date, href }: {
  item: CertificateContent | AchievementContent;
  image?: string;
  organization?: string;
  date?: string;
  href?: string;
}) {
  return (
    <article className="grid grid-cols-[96px_minmax(0,1fr)] gap-5 border-t border-white/10 py-5 first:border-t-0 first:pt-0 max-[480px]:grid-cols-1" data-reveal>
      {image && <div className="relative aspect-4/3 overflow-hidden bg-white/3.5 max-[480px]:max-w-55"><Image src={image} alt={`${item.title} certificate`} fill sizes="220px" className="object-cover" /></div>}
      <div className="flex min-w-0 items-start justify-between gap-4">
        <div className="min-w-0">
          {(organization || date) && <p className="m-0 font-mono text-[9px] uppercase tracking-[.07em] text-[#f06445]">{[organization, formatDate(date)].filter(Boolean).join(' · ')}</p>}
          <h3 className="mb-0 mt-2 wrap-break-word text-[16px] font-semibold leading-snug tracking-tight">{item.title}</h3>
          {item.description?.trim() && <p className="mb-0 mt-2 max-w-140 whitespace-pre-line text-[11px] leading-[1.75] text-[#99958f]">{item.description.trim()}</p>}
          {'credentialId' in item && item.credentialId?.trim() && <p className="mb-0 mt-2 font-mono text-[9px] text-[#77736d]">Credential {item.credentialId}</p>}
          {'expirationDate' in item && item.expirationDate && <p className="mb-0 mt-1 text-[10px] text-[#77736d]">Expires {formatDate(item.expirationDate)}</p>}
        </div>
        {href && <a className="shrink-0 p-1 text-[#99958f] transition-colors hover:text-[#f06445] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445]" href={href} target="_blank" rel="noreferrer" aria-label={`Open ${item.title}`}><ArrowUpRight size={16} aria-hidden="true" /></a>}
      </div>
    </article>
  );
}

export function RecognitionSection({ certificates, achievements }: { certificates: CertificateContent[]; achievements: AchievementContent[] }) {
  const validCertificates = certificates.filter((item) => hasText(item.title));
  const validAchievements = achievements.filter((item) => hasText(item.title));
  if (!validCertificates.length && !validAchievements.length) return null;

  return (
    <section id="recognition" className="scroll-mt-8 py-16 max-[700px]:py-12" aria-labelledby="recognition-title">
      <SectionHeading eyebrow="Milestones" title="Recognition" id="recognition-title" />
      <div className="grid grid-cols-2 gap-x-10 max-[760px]:grid-cols-1" data-reveal>
        {validCertificates.length > 0 && <div>
          <h3 className="mb-4 font-mono text-[9px] font-semibold uppercase tracking-[.12em] text-[#96928b]">Certificates</h3>
          {validCertificates.map((item) => <RecognitionEntry key={item.id} item={item} image={certificateImage(item)} organization={item.issuingOrganization} date={item.issueDate} href={item.verificationUrl && isSafeHref(item.verificationUrl) ? item.verificationUrl : item.assetUrl && isSafeHref(item.assetUrl) ? item.assetUrl : undefined} />)}
        </div>}
        {validAchievements.length > 0 && <div className={validCertificates.length ? 'max-[760px]:mt-8' : ''}>
          <h3 className="mb-4 font-mono text-[9px] font-semibold uppercase tracking-[.12em] text-[#96928b]">Achievements</h3>
          {validAchievements.map((item) => <RecognitionEntry key={item.id} item={item} image={achievementImage(item)} organization={item.organization} date={item.date} href={item.imageUrl && isSafeHref(item.imageUrl) ? item.imageUrl : undefined} />)}
        </div>}
      </div>
    </section>
  );
}