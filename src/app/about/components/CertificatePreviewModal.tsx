'use client';

import Image from 'next/image';
import { ArrowUpRight, ExternalLink, FileText, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { formatDate, isImageAsset, isPdfAsset } from './about-utils';

export interface PreviewCertificate {
  id: string;
  title: string;
  organization?: string;
  date?: string;
  credentialId?: string;
  assetUrl: string;
  verificationUrl?: string;
}

export function CertificatePreviewModal({
  certificate,
  onClose,
}: {
  certificate: PreviewCertificate | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (certificate && !dialog.open) dialog.showModal();
    if (!certificate && dialog.open) dialog.close();
  }, [certificate]);

  const isPdf = certificate ? isPdfAsset(certificate.assetUrl) : false;
  const isImage = certificate ? isImageAsset(certificate.assetUrl) : false;

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      aria-labelledby="certificate-preview-title"
      className="skill-dialog m-auto max-h-[calc(100dvh-1.5rem)] w-[min(56rem,calc(100vw-1.5rem))] overflow-y-auto border border-white/15 bg-[#1c1c1b] p-0 text-[#f4f2ee] shadow-2xl"
    >
      {certificate && (
        <article className="p-5 sm:p-7">
          <header className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
            <div className="min-w-0">
              {(certificate.organization || certificate.date) && (
                <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[#f06445]">
                  {[
                    certificate.organization,
                    certificate.date ? formatDate(certificate.date) : '',
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              )}

              <h2
                id="certificate-preview-title"
                className="m-0 wrap-break-word text-xl font-bold tracking-[-0.02em] sm:text-2xl"
              >
                {certificate.title}
              </h2>

              {certificate.credentialId && (
                <p className="mb-0 mt-2 font-mono text-[10px] text-[#85817b]">
                  Credential ID: {certificate.credentialId}
                </p>
              )}
            </div>

            <button
              type="button"
              autoFocus
              onClick={onClose}
              aria-label="Close certificate preview"
              className="grid size-10 shrink-0 cursor-pointer place-items-center border border-white/15 text-[#c5c2bc] transition-colors duration-200 hover:border-[#f06445] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-[#f06445]"
            >
              <X size={17} aria-hidden="true" />
            </button>
          </header>

          {/* Asset Preview Area */}
          <div className="mt-5 overflow-hidden border border-white/10 bg-[#141414]">
            {isPdf ? (
              <iframe
                src={certificate.assetUrl}
                title={`${certificate.title} certificate PDF`}
                className="h-[64vh] min-h-[360px] w-full border-0 bg-[#141414]"
              />
            ) : isImage ? (
              <div className="relative flex min-h-[280px] items-center justify-center p-3 sm:p-5">
                <Image
                  src={certificate.assetUrl}
                  alt={`${certificate.title} certificate`}
                  width={1200}
                  height={900}
                  unoptimized
                  className="max-h-[66vh] w-auto object-contain"
                />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
                <FileText size={32} className="text-[#f06445]" aria-hidden="true" />
                <p className="m-0 text-sm text-[#c5c2bc]">
                  This certificate file is ready to view in a new tab.
                </p>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <footer className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <a
              href={certificate.assetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-10 items-center gap-2 border border-white/15 bg-[#222221] px-4 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#f4f2ee] transition-colors hover:border-[#f06445] hover:text-[#f06445]"
            >
              <span>{isPdf ? 'Open / Download PDF' : 'Open original'}</span>
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            {certificate.verificationUrl && (
              <a
                href={certificate.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-10 items-center gap-2 bg-[#f06445] px-4 font-mono text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#171717] transition-colors hover:bg-[#ff795a]"
              >
                <ExternalLink size={13} aria-hidden="true" />
                <span>Verify credential</span>
              </a>
            )}
          </footer>
        </article>
      )}
    </dialog>
  );
}
