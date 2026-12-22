'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Code2, Image as ImageIcon, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { SkillContent } from '@/lib/api/portfolio-content';

export function SkillLogo({
  name,
  logo,
  large = false,
}: {
  name: string;
  logo?: string | null;
  large?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <span
      className={`grid shrink-0 place-items-center overflow-hidden border border-white/10 bg-white/4 text-[#f06445] ${
        large ? 'size-16' : 'size-12'
      }`}
    >
      {logo && !failed ? (
        <Image
          src={logo}
          alt={`${name} logo`}
          width={large ? 64 : 48}
          height={large ? 64 : 48}
          unoptimized
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="size-full object-contain p-2"
        />
      ) : (
        <Code2 size={large ? 30 : 24} aria-hidden="true" />
      )}
    </span>
  );
}

export function ExpertiseBar({ expertise }: { expertise?: number | null }) {
  const progressRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const value =
    typeof expertise === 'number' && Number.isFinite(expertise)
      ? Math.min(100, Math.max(0, expertise))
      : null;

  useEffect(() => {
    const element = progressRef.current;
    if (!element) return;

    if (typeof IntersectionObserver === 'undefined') {
      const frame = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-4 flex items-center gap-3">
      <div
        ref={progressRef}
        role={value === null ? undefined : 'progressbar'}
        aria-label={value === null ? undefined : 'Expertise'}
        aria-valuemin={value === null ? undefined : 0}
        aria-valuemax={value === null ? undefined : 100}
        aria-valuenow={value ?? undefined}
        className="h-1.5 min-w-0 flex-1 overflow-hidden bg-white/10"
      >
        {value !== null && (
          <span
            className="block h-full bg-[#f06445] transition-[width] duration-700 ease-out"
            style={{ width: `${visible ? value : 0}%` }}
          />
        )}
      </div>
      <span className="w-12 shrink-0 text-right font-mono text-xs font-semibold tabular-nums text-[#f4f2ee]">
        {value === null ? 'Not set' : `${value}%`}
      </span>
    </div>
  );
}

function formatStartedAt(value?: string | null) {
  if (!value) return null;
  const date = new Date(`${value.slice(0, 10)}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat(undefined, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function SkillDetailDialog({
  skill,
  onClose,
}: {
  skill: SkillContent | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (skill && !dialog.open) dialog.showModal();
    if (!skill && dialog.open) dialog.close();
  }, [skill]);

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      aria-labelledby="skill-detail-title"
      className="skill-dialog m-auto max-h-[calc(100dvh-1rem)] w-[min(48rem,calc(100vw-1rem))] overflow-y-auto border border-white/15 bg-[#1c1c1b] p-0 text-[#f4f2ee] shadow-2xl"
    >
      {skill && (
        <article className="p-6 sm:p-8">
          <header className="flex items-start justify-between gap-5 border-b border-white/10 pb-6">
            <div className="flex min-w-0 items-center gap-4">
              <SkillLogo
                key={skill.id}
                name={skill.name}
                logo={skill.logo}
                large
              />
              <div className="min-w-0">
                {skill.category && (
                  <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#f06445]">
                    {skill.category}
                  </p>
                )}
                <h2
                  id="skill-detail-title"
                  className="m-0 wrap-break-word text-2xl font-bold"
                >
                  {skill.name}
                </h2>
              </div>
            </div>

            <button
              type="button"
              autoFocus
              onClick={onClose}
              aria-label="Close skill details"
              className="grid size-10 shrink-0 place-items-center border border-white/15 text-[#c5c2bc] transition-colors duration-200 hover:border-[#f06445] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-[#f06445]"
            >
              <X size={17} aria-hidden="true" />
            </button>
          </header>

          <section
            className="border-b border-white/10 py-5"
            aria-label="Skill expertise"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="m-0 text-sm font-semibold">Expertise</p>
              <span className="font-mono text-sm tabular-nums text-[#f4f2ee]">
                {typeof skill.expertise === 'number'
                  ? `${skill.expertise}%`
                  : 'Not set'}
              </span>
            </div>

            <ExpertiseBar expertise={skill.expertise} />

            <div className="mt-4 grid gap-2 text-xs text-[#9c9b98] sm:grid-cols-2">
              <p className="m-0">
                Started: {formatStartedAt(skill.startedAt) ?? 'Not specified'}
              </p>
              <p className="m-0">
                Time using this skill:{' '}
                {skill.experienceDuration ?? 'Experience duration not specified'}
              </p>
            </div>
          </section>

          {skill.description && (
            <p className="m-0 mt-5 whitespace-pre-line text-sm leading-7 text-[#c5c2bc]">
              {skill.description}
            </p>
          )}

          {skill.featured && (
            <p className="mb-0 mt-4 font-mono text-[9px] uppercase tracking-wide text-[#f28a73]">
              Featured skill
            </p>
          )}

          {(skill.concepts?.length ?? 0) > 0 && (
            <section className="mt-7">
              <h3 className="mb-3 font-mono text-[10px] uppercase tracking-widest text-[#f06445]">
                Concepts and tools
              </h3>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {skill.concepts?.map((concept) => (
                  <li
                    key={concept}
                    className="border border-white/10 px-3 py-2 text-xs text-[#c5c2bc]"
                  >
                    {concept}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-7 border-t border-white/10 pt-5">
            <h3 className="mb-3 font-mono text-[10px] uppercase tracking-widest text-[#f06445]">
              Projects using {skill.name}
            </h3>

            {(skill.projects?.length ?? 0) > 0 ? (
              <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
                {skill.projects?.map((project) => (
                  <li key={project.id}>
                    <Link
                      className="group flex h-full min-h-28 gap-3 border border-white/10 p-3 text-[#d3d0ca] transition-colors duration-200 hover:border-[#f06445]/50 hover:bg-white/3 focus-visible:outline-2 focus-visible:outline-[#f06445]"
                      href={`/projects/${encodeURIComponent(
                        project.slug || project.id,
                      )}`}
                      onClick={onClose}
                    >
                      <span className="grid size-16 shrink-0 place-items-center overflow-hidden bg-white/5 text-[#9c9b98]">
                        {project.coverImage?.url ? (
                          <Image
                            src={project.coverImage.url}
                            alt={
                              project.coverImage.alt ||
                              `${project.name} project`
                            }
                            width={64}
                            height={64}
                            unoptimized
                            loading="lazy"
                            className="size-full object-cover"
                          />
                        ) : (
                          <ImageIcon size={20} aria-hidden="true" />
                        )}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="flex items-start justify-between gap-2">
                          <span className="wrap-break-word text-sm font-semibold text-[#f4f2ee]">
                            {project.name}
                          </span>
                          <ArrowUpRight
                            size={15}
                            aria-hidden="true"
                            className="shrink-0 text-[#f06445] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </span>

                        {project.summary && (
                          <span className="mt-1 line-clamp-2 text-xs leading-5 text-[#9c9b98]">
                            {project.summary}
                          </span>
                        )}

                        <span className="mt-2 block text-[10px] font-semibold uppercase tracking-wide text-[#f28a73]">
                          View project
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="m-0 border border-dashed border-white/15 px-4 py-5 text-sm text-[#9c9b98]">
                No published projects are associated with this skill yet.
              </p>
            )}
          </section>
        </article>
      )}
    </dialog>
  );
}
