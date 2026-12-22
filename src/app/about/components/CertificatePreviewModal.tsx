'use client';

import Image from 'next/image';
import { ExternalLink, FileText, X } from 'lucide-react';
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
  const inlinePdfUrl =
    certificate && isPdf
      ? `/api/certificate-preview?url=${encodeURIComponent(certificate.assetUrl)}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`
      : undefined;

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      aria-labelledby="certificate-preview-title"
      className="skill-dialog m-auto max-h-[calc(100dvh-1.5rem)] w-[min(68rem,calc(100vw-1.5rem))] overflow-hidden border border-white/15 bg-[#1c1c1b] p-0 text-[#f4f2ee] shadow-2xl open:flex open:flex-col"
    >
      {certificate && (
        <article className="flex min-h-0 flex-1 flex-col p-4 sm:p-6">
          <header className="flex shrink-0 items-start justify-between gap-4 border-b border-white/10 pb-4">
            <div className="min-w-0">
              {(certificate.organization || certificate.date) && (
                <p className="mb-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#f06445]">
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
                className="m-0 wrap-break-word text-lg font-bold tracking-[-0.02em] sm:text-xl"
              >
                {certificate.title}
              </h2>

              {certificate.credentialId && (
                <p className="mb-0 mt-1.5 font-mono text-[10px] text-[#85817b]">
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

          {/* In-app Asset Preview Area: fits full certificate within remaining viewport */}
          <div
            className="mt-4 flex min-h-0 flex-1 select-none items-center justify-center overflow-hidden border border-white/10 bg-[#141414]"
            onContextMenu={(event) => event.preventDefault()}
          >
            {isPdf && inlinePdfUrl ? (
              <iframe
                src={inlinePdfUrl}
                title={`${certificate.title} certificate PDF`}
                className="h-[min(74dvh,760px)] w-full border-0 bg-[#141414]"
              />
            ) : isImage ? (
              <div className="flex h-full w-full items-center justify-center p-2 sm:p-4">
                <Image
                  src={certificate.assetUrl}
                  alt={`${certificate.title} certificate`}
                  width={1600}
                  height={1200}
                  unoptimized
                  draggable={false}
                  className="max-h-[72dvh] w-auto max-w-full object-contain"
                />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
                <FileText size={32} className="text-[#f06445]" aria-hidden="true" />
                <p className="m-0 text-sm text-[#c5c2bc]">
                  Preview is not available for this file format.
                </p>
              </div>
            )}
          </div>

          {certificate.verificationUrl && (
            <footer className="mt-4 flex shrink-0 items-center justify-end border-t border-white/10 pt-4">
              <a
                href={certificate.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-10 items-center gap-2 bg-[#f06445] px-4 font-mono text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#171717] transition-colors hover:bg-[#ff795a]"
              >
                <ExternalLink size={13} aria-hidden="true" />
                <span>Verify credential</span>
              </a>
            </footer>
          )}
        </article>
      )}
    </dialog>
  );
}
