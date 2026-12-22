
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Layers3,
} from 'lucide-react';
import { notFound } from 'next/navigation';

import { SiteNav } from '@/components/layout/SiteNav';
import { getProjectById } from '@/lib/api/projects';
import type { Project, ProjectImage } from '@/lib/api/projects';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectById(slug);

  if (!project) {
    return {
      title: 'Project not found',
      description: 'The requested project could not be found.',
    };
  }

  return {
    title: `${project.name} | Projects`,
    description: project.summary,
    openGraph: {
      title: project.name,
      description: project.summary,
      ...(project.coverImage?.url
        ? {
            images: [
              {
                url: project.coverImage.url,
                alt: project.coverImage.alt,
              },
            ],
          }
        : {}),
    },
  };
}

function imageSource(url: string) {
  const value = url.trim();

  if (/^https?:\/\//i.test(value)) return value;

  if (value.startsWith('/') && !value.startsWith('//')) return value;

  return `/${value.replace(/^\/+/, '')}`;
}

function safeHref(url?: string) {
  const value = url?.trim();

  if (!value) return undefined;

  if (/^(https?:\/\/|mailto:|tel:)/i.test(value)) return value;

  if (value.startsWith('/') && !value.startsWith('//')) return value;

  return undefined;
}

function unique(items?: string[]) {
  return [
    ...new Map(
      (items ?? [])
        .filter((item) => item?.trim())
        .map((item) => [item.trim().toLowerCase(), item.trim()]),
    ).values(),
  ];
}

function DetailSection({
  index,
  title,
  items,
}: {
  index: string;
  title: string;
  items?: string[];
}) {
  const entries = unique(items);

  if (!entries.length) return null;

  return (
    <section
      className="border-t border-white/10 py-9"
      data-reveal
    >
      <div className="grid gap-5 sm:grid-cols-[100px_minmax(0,1fr)]">
        <p className="m-0 font-mono text-[10px] font-semibold uppercase tracking-[.13em] text-[#f06445]">
          {index}
        </p>

        <div>
          <h2 className="mb-5 text-[clamp(21px,2.5vw,27px)] font-bold tracking-[-.05em]">
            {title}
          </h2>

          <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
            {entries.map((item) => (
              <li
                className="border border-white/10 bg-white/[.025] px-4 py-3 text-[13px] leading-5 text-[#c6c4c0] transition-colors duration-300 hover:border-[#f06445]/50 hover:bg-white/[.045]"
                key={item}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function CopySection({
  index,
  title,
  value,
}: {
  index: string;
  title: string;
  value?: string;
}) {
  if (!value?.trim()) return null;

  return (
    <section className="border-t border-white/10 py-9" data-reveal>
      <div className="grid gap-5 sm:grid-cols-[100px_minmax(0,1fr)]">
        <p className="m-0 font-mono text-[10px] font-semibold uppercase tracking-[.13em] text-[#f06445]">
          {index}
        </p>

        <div>
          <h2 className="mb-5 text-[clamp(21px,2.5vw,27px)] font-bold tracking-[-.05em]">
            {title}
          </h2>

          <p className="m-0 max-w-[820px] whitespace-pre-line text-[14px] leading-[1.95] text-[#c6c4c0] sm:text-[15px]">
            {value.trim()}
          </p>
        </div>
      </div>
    </section>
  );
}

function ImageFigure({
  image,
  featured = false,
}: {
  image: ProjectImage;
  featured?: boolean;
}) {
  return (
    <figure
      className={`group relative m-0 overflow-hidden border border-white/10 bg-[#171717] ${
        featured ? 'aspect-video w-full' : 'aspect-[4/3]'
      }`}
      data-reveal
    >
      <Image
        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
        src={imageSource(image.url)}
        alt={image.alt || 'Project screenshot'}
        fill
        sizes={
          featured
            ? '(max-width: 760px) 100vw, 90vw'
            : '(max-width: 560px) 100vw, 50vw'
        }
        quality={85}
        priority={featured}
      />

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414]/75 via-transparent to-transparent opacity-70"
        aria-hidden="true"
      />

      {image.caption?.trim() && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-5 pb-4 pt-9 text-xs leading-5 text-[#f4f2ee] opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
          {image.caption}
        </figcaption>
      )}
    </figure>
  );
}

function ProjectLink({
  label,
  url,
  primary = false,
}: {
  label: string;
  url: string;
  primary?: boolean;
}) {
  const href = safeHref(url);

  if (!href) return null;

  const external = /^https?:\/\//i.test(href);

  return (
    <a
      className={`group inline-flex min-h-12 items-center justify-between gap-5 border px-4 py-3 text-[10px] font-bold uppercase tracking-[.07em] transition-colors duration-300 ${
        primary
          ? 'border-[#f06445] bg-[#f06445] text-[#171717] hover:bg-[#ff7959]'
          : 'border-white/15 text-[#d3d1cd] hover:border-[#f06445] hover:bg-[#f06445] hover:text-[#171717]'
      }`}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      <span>{label}</span>

      <ArrowUpRight
        size={15}
        strokeWidth={1.8}
        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}

function metaRows(project: Project) {
  return [
    ['Role', project.role],
    ['Client', project.client],
    ['Year', project.year?.toString()],
    ['Status', project.status],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]?.trim()));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectById(slug);

  if (!project) notFound();

  const stackGroups = [
    ['Technologies', project.technologies],
    ['Frontend', project.stack?.frontend],
    ['Backend', project.stack?.backend],
    ['Database', project.stack?.database],
    ['AI / ML', project.stack?.aiMl],
    ['Infrastructure', project.stack?.infrastructure],
    ['Libraries', project.libraries],
    ['Tools', project.stack?.tools],
  ]
    .map(([label, items]) => [
      label,
      unique(items as string[] | undefined),
    ] as const)
    .filter(([, items]) => items.length > 0);

  const links = [
    project.liveUrl
      ? { label: 'Open live product', url: project.liveUrl, primary: true }
      : null,
    ...project.links.map((link) => ({
      label: link.label,
      url: link.url,
    })),
    ...project.githubUrls.map((url, index) => ({
      label: `GitHub${project.githubUrls.length > 1 ? ` ${index + 1}` : ''}`,
      url,
    })),
    project.repositoryUrl
      ? { label: 'Repository', url: project.repositoryUrl }
      : null,
    project.caseStudyUrl
      ? { label: 'Case study', url: project.caseStudyUrl }
      : null,
  ].filter(
    (link): link is { label: string; url: string; primary?: boolean } =>
      Boolean(link?.label?.trim() && safeHref(link.url)),
  );

  const details = metaRows(project);

  return (
    <main className="min-h-screen">
      <div className="about-container">
        <SiteNav />
      </div>

      <article className="about-container pb-28 max-[760px]:pb-20">
        {/* Breadcrumb */}
        <div
          className="flex items-center justify-between gap-4 border-b border-white/10 py-5"
          data-reveal
        >
          <Link
            className="group inline-flex items-center gap-2 text-[11px] font-bold text-[#c6c4c0] transition-colors hover:text-[#f06445]"
            href="/projects"
          >
            <ArrowLeft
              size={15}
              className="transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            All projects
          </Link>

          <span className="text-right font-mono text-[9px] uppercase tracking-[.12em] text-[#777773]">
            Case study / {project.category || 'Project'}
          </span>
        </div>

        {/* Hero */}
        <header className="relative overflow-hidden border-b border-white/10 py-[clamp(64px,9vw,112px)] max-[760px]:py-12">
          <div
            className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border border-[#f06445]/15 bg-[#f06445]/[.035]"
            aria-hidden="true"
          />

          <div className="relative grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
            <div className="min-w-0">
              <p className="mb-6 font-mono text-[9px] font-semibold uppercase tracking-[.15em] text-[#f06445]">
                Selected work
                {project.year ? ` / ${project.year}` : ''}
              </p>

              <h1
                className="m-0 max-w-[1050px] break-words text-[clamp(54px,9.5vw,132px)] font-extrabold leading-[.87] tracking-[-.09em]"
                data-motion="title"
              >
                {project.name}
                <span className="text-[#f06445]">.</span>
              </h1>

              {project.summary && (
                <p
                  className="mb-0 mt-8 max-w-[700px] text-[clamp(16px,2vw,22px)] leading-[1.7] text-[#b5b3af]"
                  data-motion="copy"
                >
                  {project.summary}
                </p>
              )}
            </div>

            <div className="flex min-w-0 flex-col gap-3 lg:pb-1">
              {links[0] && <ProjectLink {...links[0]} />}

              {project.projectTypes?.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2" aria-label="Project types">
                  {unique(project.projectTypes).map((type) => (
                    <span
                      className="border border-[#f06445]/35 px-3 py-2 font-mono text-[9px] uppercase tracking-wide text-[#f28a73]"
                      key={type}
                    >
                      {type.replaceAll('-', ' ')}
                    </span>
                  ))}
                </div>
              )}

              {unique(project.technologies).length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {unique(project.technologies).map((technology) => (
                    <span
                      className="border border-white/10 px-3 py-2 font-mono text-[10px] text-[#d3d1cd]"
                      key={technology}
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Cover image */}
        {project.coverImage?.url && (
          <div className="mb-16 pt-10 max-[760px]:mb-10 max-[760px]:pt-7">
            <ImageFigure image={project.coverImage} featured />
          </div>
        )}

        {/* Case study body */}
        <div className="grid grid-cols-[minmax(0,1fr)_280px] gap-16 max-[1000px]:grid-cols-1 max-[1000px]:gap-10">
          <div className="min-w-0">
            <section className="pb-12" data-reveal>
              <div className="grid gap-5 sm:grid-cols-[100px_minmax(0,1fr)]">
                <p className="m-0 font-mono text-[10px] font-semibold uppercase tracking-[.13em] text-[#f06445]">
                  01 / Brief
                </p>

                <div>
                  <h2 className="mb-5 text-[clamp(25px,3vw,34px)] font-bold leading-tight tracking-[-.06em]">
                    Built to move work forward.
                  </h2>

                  <p className="m-0 max-w-[820px] whitespace-pre-line text-[14px] leading-[1.95] text-[#c6c4c0] sm:text-[15px]">
                    {project.description || project.summary}
                  </p>
                </div>
              </div>
            </section>

            {/* Metrics */}
            {project.metrics.length > 0 && (
              <section
                className="mb-2 grid grid-cols-2 gap-px border border-white/10 bg-white/10 sm:grid-cols-3"
                data-reveal
                aria-label="Project results"
              >
                {project.metrics.map((metric) => (
                  <div
                    className="bg-[#222221] p-5 transition-colors duration-300 hover:bg-[#292725]"
                    key={`${metric.label}-${metric.value}`}
                  >
                    <p className="m-0 text-2xl font-bold tracking-[-.05em]">
                      {metric.value}
                    </p>

                    <p className="mb-0 mt-2 font-mono text-[9px] uppercase tracking-[.1em] text-[#898984]">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </section>
            )}

            <DetailSection
              index="Highlights"
              title="What shipped"
              items={project.highlights}
            />

            {!project.featureDetails?.length && (
              <DetailSection
                index="Features"
                title="The useful details"
                items={project.features}
              />
            )}

            {project.featureDetails?.length > 0 && (
              <section className="border-t border-white/10 py-9" data-reveal>
                <div className="grid gap-5 sm:grid-cols-[100px_minmax(0,1fr)]">
                  <p className="m-0 font-mono text-[10px] font-semibold uppercase tracking-[.13em] text-[#f06445]">
                    Features
                  </p>

                  <div>
                    <h2 className="mb-5 text-[clamp(21px,2.5vw,27px)] font-bold tracking-[-.05em]">
                      The useful details
                    </h2>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {project.featureDetails.map((feature) => (
                        <article
                          className="border border-white/10 bg-white/[.025] p-4 transition-colors hover:border-white/20"
                          key={`${feature.title}-${feature.description}`}
                        >
                          <h3 className="m-0 text-sm font-bold text-[#f4f2ee]">
                            {feature.title}
                          </h3>

                          <p className="mb-0 mt-2 text-sm leading-6 text-[#9c9b98]">
                            {feature.description}
                          </p>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )}

            <CopySection
              index="Problem"
              title="The problem and the response"
              value={project.problemSolution?.problemStatement}
            />

            <CopySection
              index="Solution"
              title="Proposed solution"
              value={project.problemSolution?.proposedSolution}
            />

            <CopySection
              index="Audience"
              title="Who it serves"
              value={project.problemSolution?.targetAudience}
            />

            <CopySection
              index="Motivation"
              title="Why I built it"
              value={project.problemSolution?.whyBuilt}
            />

            {project.architecture && (
              <>
                <CopySection
                  index="Architecture"
                  title="Architecture overview"
                  value={project.architecture.overview}
                />

                {project.architecture.diagramUrl && (
                  <ImageFigure
                    image={{
                      url: project.architecture.diagramUrl,
                      alt:
                        project.architecture.diagramAlt ||
                        'Project architecture diagram',
                    }}
                    featured
                  />
                )}
              </>
            )}

            <CopySection
              index="Outcome"
              title="Project outcomes"
              value={project.projectOutcomes}
            />

            {!project.projectOutcomes && (
              <DetailSection
                index="Outcomes"
                title="The result"
                items={project.outcomes}
              />
            )}

            <CopySection
              index="Achievements"
              title="Achievements"
              value={project.achievements}
            />

            <CopySection
              index="Learnings"
              title="Lessons learned"
              value={project.lessonsLearned}
            />

            {project.challengeDetails?.length > 0 && (
              <section className="border-t border-white/10 py-9" data-reveal>
                <div className="grid gap-5 sm:grid-cols-[100px_minmax(0,1fr)]">
                  <p className="m-0 font-mono text-[10px] font-semibold uppercase tracking-[.13em] text-[#f06445]">
                    Challenges
                  </p>

                  <div>
                    <h2 className="mb-6 text-[clamp(21px,2.5vw,27px)] font-bold tracking-[-.05em]">
                      Where the thinking mattered
                    </h2>

                    <div className="space-y-7">
                      {project.challengeDetails.map((challenge) => (
                        <article
                          className="border-b border-white/[.07] pb-6 last:border-0"
                          key={`${challenge.title}-${challenge.problem}`}
                        >
                          <h3 className="m-0 text-base font-bold">
                            {challenge.title}
                          </h3>

                          <p className="mb-0 mt-3 text-sm leading-7 text-[#c6c4c0]">
                            <strong className="text-[#f06445]">Problem:</strong>{' '}
                            {challenge.problem}
                          </p>

                          <p className="mb-0 mt-2 text-sm leading-7 text-[#c6c4c0]">
                            <strong className="text-[#f06445]">Solution:</strong>{' '}
                            {challenge.solution}
                          </p>

                          {challenge.technicalExplanation && (
                            <p className="mb-0 mt-3 text-sm leading-7 text-[#99958f]">
                              {challenge.technicalExplanation}
                            </p>
                          )}
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {project.futureImprovements?.length > 0 && (
              <section className="border-t border-white/10 py-9" data-reveal>
                <div className="grid gap-5 sm:grid-cols-[100px_minmax(0,1fr)]">
                  <p className="m-0 font-mono text-[10px] font-semibold uppercase tracking-[.13em] text-[#f06445]">
                    Next
                  </p>

                  <div>
                    <h2 className="mb-5 text-[clamp(21px,2.5vw,27px)] font-bold tracking-[-.05em]">
                      Future improvements
                    </h2>

                    <div className="space-y-3">
                      {project.futureImprovements.map((improvement) => (
                        <article
                          className="border border-white/10 p-4"
                          key={`${improvement.title}-${improvement.description}`}
                        >
                          <h3 className="m-0 text-sm font-bold">
                            {improvement.title}

                            {improvement.priority && (
                              <span className="ml-2 font-mono text-[9px] uppercase text-[#f06445]">
                                {improvement.priority}
                              </span>
                            )}
                          </h3>

                          <p className="mb-0 mt-2 text-sm leading-6 text-[#9c9b98]">
                            {improvement.description}
                          </p>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {!project.challengeDetails?.length && (
              <DetailSection
                index="Challenges"
                title="Where the thinking mattered"
                items={project.challenges}
              />
            )}

            {/* Gallery */}
            {project.gallery.length > 0 && (
              <section className="border-t border-white/10 py-10" data-reveal>
                <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="mb-2 font-mono text-[9px] font-semibold uppercase tracking-[.14em] text-[#f06445]">
                      Visual proof
                    </p>

                    <h2 className="m-0 text-[clamp(27px,4vw,38px)] font-bold tracking-[-.06em]">
                      Inside the build.
                    </h2>
                  </div>

                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#777773]">
                    {project.gallery.length.toString().padStart(2, '0')} frames
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 max-[560px]:grid-cols-1">
                  {project.gallery.map((image, index) => (
                    <ImageFigure
                      image={image}
                      key={`${image.url}-${index}`}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Project sidebar */}
          <aside
            className="min-w-0"
            aria-label="Project details"
          >
            <div className="space-y-9 lg:sticky lg:top-8">
              {details.length > 0 && (
                <section className="border-t border-white/10 pt-5" data-reveal>
                  <h2 className="mb-5 font-mono text-[9px] font-semibold uppercase tracking-[.14em] text-[#f06445]">
                    Project details
                  </h2>

                  <dl className="m-0 space-y-4">
                    {details.map(([label, value]) => (
                      <div
                        className="flex justify-between gap-4 border-b border-white/[.06] pb-3"
                        key={label}
                      >
                        <dt className="text-xs text-[#777773]">{label}</dt>
                        <dd className="m-0 text-right text-xs text-[#d3d1cd]">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}

              {(project.startedAt || project.completedAt) && (
                <section className="border-t border-white/10 pt-5" data-reveal>
                  <h2 className="mb-5 flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[.14em] text-[#f06445]">
                    <CalendarDays size={14} aria-hidden="true" />
                    Timeline
                  </h2>

                  <div className="relative ml-1 border-l border-[#f06445]/40 pl-5">
                    {project.startedAt && (
                      <div className="mb-5">
                        <p className="m-0 text-[9px] uppercase tracking-wider text-[#777773]">
                          Started
                        </p>
                        <p className="mb-0 mt-1 text-sm text-[#d3d1cd]">
                          {project.startedAt}
                        </p>
                      </div>
                    )}

                    {project.completedAt && (
                      <div>
                        <p className="m-0 text-[9px] uppercase tracking-wider text-[#777773]">
                          Completed
                        </p>
                        <p className="mb-0 mt-1 text-sm text-[#d3d1cd]">
                          {project.completedAt}
                        </p>
                      </div>
                    )}
                  </div>
                </section>
              )}

              {stackGroups.length > 0 && (
                <section className="border-t border-white/10 pt-5" data-reveal>
                  <h2 className="mb-5 flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[.14em] text-[#f06445]">
                    <Layers3 size={14} aria-hidden="true" />
                    Build system
                  </h2>

                  <div className="space-y-6">
                    {stackGroups.map(([group, items]) => (
                      <div key={group}>
                        <h3 className="mb-3 text-[9px] font-bold uppercase tracking-[.1em] text-[#777773]">
                          {group}
                        </h3>

                        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                          {items.map((item) => (
                            <li
                              className="border border-white/10 px-3 py-2 text-[11px] text-[#c6c4c0] transition-colors hover:border-[#f06445] hover:text-[#f06445]"
                              key={item}
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {links.length > 1 && (
                <section className="border-t border-white/10 pt-5" data-reveal>
                  <h2 className="mb-4 font-mono text-[9px] font-semibold uppercase tracking-[.14em] text-[#f06445]">
                    Explore the work
                  </h2>

                  <div className="grid gap-2">
                    {links.slice(1).map((link) => (
                      <ProjectLink key={`${link.label}-${link.url}`} {...link} />
                    ))}
                  </div>
                </section>
              )}

              <Link
                href="/projects"
                className="group flex items-center justify-between border-t border-white/10 pt-5 text-[10px] font-bold uppercase tracking-[.08em] text-[#99958f] transition-colors hover:text-[#f06445]"
              >
                More projects

                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </aside>
        </div>
      </article>
    </main>
  );
}
