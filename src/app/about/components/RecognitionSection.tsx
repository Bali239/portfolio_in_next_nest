
import Image from 'next/image';
import { ArrowUpRight, Award, ExternalLink } from 'lucide-react';
import type {
  AchievementContent,
  CertificateContent,
} from '@/lib/api/portfolio-content';
import {
  achievementImage,
  certificateImage,
  formatDate,
  hasText,
  isSafeHref,
} from './about-utils';
import { SectionHeading } from './SectionHeading';

function RecognitionEntry({
  item,
  image,
  organization,
  date,
  href,
  type,
}: {
  item: CertificateContent | AchievementContent;
  image?: string;
  organization?: string;
  date?: string;
  href?: string;
  type: 'certificate' | 'achievement';
}) {
  const issuer = organization?.trim();
  const title = item.title.trim();
  const description = item.description?.trim();

  return (
    <article
      className="group border border-white/10 bg-[#20201f] p-5 transition-colors duration-300 hover:border-[#f06445]/45"
      data-reveal
    >
      <div className="flex gap-4 max-[480px]:flex-col">
        {image ? (
          <a
            href={href || image}
            target="_blank"
            rel="noreferrer"
            className="relative block aspect-[4/3] w-28 shrink-0 overflow-hidden border border-white/10 bg-[#242220] max-[480px]:w-full max-[480px]:max-w-65"
            aria-label={`View ${title} image`}
          >
            <Image
              src={image}
              alt={`${title} ${type} image`}
              fill
              sizes="(max-width: 480px) 260px, 112px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/10" />
          </a>
        ) : (
          <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-white/10 bg-white/[0.025] text-[#f06445]">
            <Award size={23} strokeWidth={1.4} aria-hidden="true" />
          </div>
        )}

        <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              {issuer && (
                <span className="text-[11px] font-medium text-[#f06445]">
                  {issuer}
                </span>
              )}

              {date && (
                <>
                  {issuer && (
                    <span className="text-[#625e58]" aria-hidden="true">
                      /
                    </span>
                  )}
                  <span className="font-mono text-[9px] uppercase tracking-[.05em] text-[#85817b]">
                    {formatDate(date)}
                  </span>
                </>
              )}
            </div>

            <h4 className="mb-0 mt-2 wrap-break-word text-[15px] font-semibold leading-snug tracking-[-.025em] text-[#e7e2db] transition-colors group-hover:text-white">
              {title}
            </h4>

            {description && (
              <p className="mb-0 mt-2 whitespace-pre-line text-[11px] leading-[1.8] text-[#99958f]">
                {description}
              </p>
            )}

            {'credentialId' in item && hasText(item.credentialId) && (
              <p className="mb-0 mt-3 font-mono text-[9px] text-[#77736d]">
                Credential ID: {item.credentialId.trim()}
              </p>
            )}

            {'expirationDate' in item && item.expirationDate && (
              <p className="mb-0 mt-1 font-mono text-[9px] text-[#77736d]">
                Expires: {formatDate(item.expirationDate)}
              </p>
            )}
          </div>

          {href && (
            <a
              className="mt-1 shrink-0 rounded-sm p-1.5 text-[#85817b] transition-colors hover:bg-white/5 hover:text-[#f06445] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445]"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${title} externally`}
            >
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function RecognitionSection({
  certificates,
  achievements,
}: {
  certificates: CertificateContent[];
  achievements: AchievementContent[];
}) {
  const validCertificates = certificates.filter((item) =>
    hasText(item.title),
  );

  const validAchievements = achievements.filter((item) =>
    hasText(item.title),
  );

  if (!validCertificates.length && !validAchievements.length) return null;

  return (
    <section
      id="recognition"
      className="scroll-mt-24 border-t border-white/10 py-[clamp(64px,9vw,112px)]"
      aria-labelledby="recognition-title"
    >
      <SectionHeading
        eyebrow="Milestones and credentials"
        title="Recognition"
        id="recognition-title"
      />

      <div
        className="mt-10 grid grid-cols-2 gap-x-12 max-[760px]:grid-cols-1 max-[760px]:gap-y-12"
      >
        {validCertificates.length > 0 && (
          <div className="min-w-0" data-reveal>
            <div className="mb-6 flex items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <Award
                  size={17}
                  strokeWidth={1.5}
                  className="text-[#f06445]"
                  aria-hidden="true"
                />
                <h3 className="m-0 text-[12px] font-semibold uppercase tracking-[.08em] text-[#e7e2db]">
                  Certificates
                </h3>
              </div>

              <span className="font-mono text-[9px] text-[#77736e]">
                {String(validCertificates.length).padStart(2, '0')}
              </span>
            </div>

            <div className="space-y-3">
              {validCertificates.map((item) => {
                const href =
                  item.verificationUrl && isSafeHref(item.verificationUrl)
                    ? item.verificationUrl
                    : item.assetUrl && isSafeHref(item.assetUrl)
                      ? item.assetUrl
                      : undefined;

                return (
                  <RecognitionEntry
                    key={item.id}
                    item={item}
                    image={certificateImage(item)}
                    organization={item.issuingOrganization}
                    date={item.issueDate}
                    href={href}
                    type="certificate"
                  />
                );
              })}
            </div>
          </div>
        )}

        {validAchievements.length > 0 && (
          <div className="min-w-0" data-reveal>
            <div className="mb-6 flex items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <ExternalLink
                  size={16}
                  strokeWidth={1.5}
                  className="text-[#f06445]"
                  aria-hidden="true"
                />
                <h3 className="m-0 text-[12px] font-semibold uppercase tracking-[.08em] text-[#e7e2db]">
                  Achievements
                </h3>
              </div>

              <span className="font-mono text-[9px] text-[#77736e]">
                {String(validAchievements.length).padStart(2, '0')}
              </span>
            </div>

            <div className="space-y-3">
              {validAchievements.map((item) => (
                <RecognitionEntry
                  key={item.id}
                  item={item}
                  image={achievementImage(item)}
                  organization={item.organization}
                  date={item.date}
                  href={
                    item.imageUrl && isSafeHref(item.imageUrl)
                      ? item.imageUrl
                      : undefined
                  }
                  type="achievement"
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
