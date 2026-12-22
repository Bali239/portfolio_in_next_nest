'use client';

import Image from 'next/image';
import { ArrowUpRight, Award, Eye, FileText } from 'lucide-react';
import { useState } from 'react';
import type { CertificateContent } from '@/lib/api/portfolio-content';
import {
  certificateImage,
  formatDate,
  hasText,
  isPdfAsset,
  isSafeHref,
} from './about-utils';
import {
  CertificatePreviewModal,
  type PreviewCertificate,
} from './CertificatePreviewModal';

export function CertificateList({
  items,
}: {
  items: CertificateContent[];
}) {
  const [selected, setSelected] = useState<PreviewCertificate | null>(null);

  return (
    <>
      <div className="space-y-3">
        {items.map((item) => {
          const title = item.title.trim();
          const issuer = item.issuingOrganization?.trim();
          const date = item.issueDate;
          const description = item.description?.trim();

          const image = certificateImage(item);
          const safeAssetUrl =
            item.assetUrl && isSafeHref(item.assetUrl)
              ? item.assetUrl.trim()
              : undefined;
          const safeVerificationUrl =
            item.verificationUrl && isSafeHref(item.verificationUrl)
              ? item.verificationUrl.trim()
              : undefined;

          const isPdf = safeAssetUrl ? isPdfAsset(safeAssetUrl) : false;

          const openPreview = () => {
            if (!safeAssetUrl) return;
            setSelected({
              id: item.id,
              title,
              organization: issuer,
              date,
              credentialId: item.credentialId?.trim(),
              assetUrl: safeAssetUrl,
              verificationUrl: safeVerificationUrl,
            });
          };

          return (
            <article
              key={item.id}
              className="group border border-white/10 bg-[#20201f] p-5 transition-colors duration-300 hover:border-[#f06445]/45"
              data-reveal
            >
              <div className="flex gap-4 max-[480px]:flex-col">
                {image && safeAssetUrl ? (
                  <button
                    type="button"
                    onClick={openPreview}
                    aria-label={`Preview ${title} certificate`}
                    className="relative block aspect-[4/3] w-28 shrink-0 cursor-pointer overflow-hidden border border-white/10 bg-[#242220] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445] max-[480px]:w-full max-[480px]:max-w-65"
                  >
                    <Image
                      src={image}
                      alt={`${title} certificate image`}
                      fill
                      sizes="(max-width: 480px) 260px, 112px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/15" />
                  </button>
                ) : safeAssetUrl && isPdf ? (
                  <button
                    type="button"
                    onClick={openPreview}
                    aria-label={`Preview ${title} PDF certificate`}
                    className="relative flex h-16 w-16 shrink-0 cursor-pointer flex-col items-center justify-center gap-1 border border-white/10 bg-white/[0.03] text-[#f06445] transition-colors hover:border-[#f06445]/60 hover:bg-[#f06445]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445]"
                  >
                    <FileText size={20} strokeWidth={1.5} aria-hidden="true" />
                    <span className="bg-[#f06445] px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider text-[#171717]">
                      PDF
                    </span>
                  </button>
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
                          <span className="font-mono text-[9px] uppercase tracking-[0.05em] text-[#85817b]">
                            {formatDate(date)}
                          </span>
                        </>
                      )}
                    </div>

                    <h4 className="mb-0 mt-2 wrap-break-word text-[15px] font-semibold leading-snug tracking-[-0.025em] text-[#e7e2db] transition-colors group-hover:text-white">
                      {title}
                    </h4>

                    {description && (
                      <p className="mb-0 mt-2 whitespace-pre-line text-[11px] leading-[1.8] text-[#99958f]">
                        {description}
                      </p>
                    )}

                    {hasText(item.credentialId) && (
                      <p className="mb-0 mt-3 font-mono text-[9px] text-[#77736d]">
                        Credential ID: {item.credentialId.trim()}
                      </p>
                    )}

                    {item.expirationDate && (
                      <p className="mb-0 mt-1 font-mono text-[9px] text-[#77736d]">
                        Expires: {formatDate(item.expirationDate)}
                      </p>
                    )}

                    {safeAssetUrl && (
                      <button
                        type="button"
                        onClick={openPreview}
                        className="mt-3 inline-flex cursor-pointer items-center gap-1.5 border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.08em] text-[#d3d0ca] transition-colors hover:border-[#f06445]/60 hover:bg-[#f06445]/10 hover:text-[#f06445] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445]"
                      >
                        <Eye size={12} aria-hidden="true" />
                        <span>View certificate</span>
                      </button>
                    )}
                  </div>

                  {safeVerificationUrl && (
                    <a
                      className="mt-1 shrink-0 rounded-sm p-1.5 text-[#85817b] transition-colors hover:bg-white/5 hover:text-[#f06445] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445]"
                      href={safeVerificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${title} externally`}
                      title="Verify credential"
                    >
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <CertificatePreviewModal
        certificate={selected}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
