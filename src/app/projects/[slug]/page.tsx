import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, CalendarDays, Layers3 } from 'lucide-react';
import { notFound } from 'next/navigation';
import { SiteNav } from '@/components/layout/SiteNav';
import { getProjectById } from '@/lib/api/projects';
import type { Project, ProjectImage } from '@/lib/api/projects';

interface ProjectPageProps { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug: id } = await params;
  const project = await getProjectById(id);
  if (!project) return { title: 'Project not found | Developer Portfolio' };
  return { title: `${project.name} | Developer Portfolio`, description: project.summary, openGraph: project.coverImage?.url ? { images: [{ url: project.coverImage.url, alt: project.coverImage.alt }] } : undefined };
}

function imageSource(url: string) { return /^(https?:|data:|\/)/i.test(url) ? url : `/${url}`; }

function DetailSection({ index, title, items }: { index: string; title: string; items?: string[] }) {
  if (!items?.length) return null;
  return <section className="group border-t border-white/10 py-9 transition-colors duration-500 hover:border-[#f06445]/60" data-reveal>
    <div className="grid gap-5 sm:grid-cols-[110px_minmax(0,1fr)]"><p className="m-0 font-mono text-[10px] font-semibold tracking-[.14em] text-[#f06445]">{index}</p><div><h2 className="mb-5 text-2xl font-bold tracking-[-.05em] transition-colors duration-300 group-hover:text-[#f06445]">{title}</h2><ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">{items.map((item) => <li className="group/item relative overflow-hidden border border-white/10 bg-white/[.025] px-4 py-3 text-[13px] leading-5 text-[#c6c4c0] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#f06445]/50 hover:bg-[#f06445] hover:text-white hover:shadow-[0_12px_30px_rgba(240,100,69,.14)]" key={item}><span className="relative z-[1]">{item}</span></li>)}</ul></div></div>
  </section>;
}

function CopySection({ index, title, value }: { index: string; title: string; value?: string }) {
  if (!value?.trim()) return null;
  return <section className="group border-t border-white/10 py-9" data-reveal><div className="grid gap-5 sm:grid-cols-[110px_minmax(0,1fr)]"><p className="m-0 font-mono text-[10px] font-semibold tracking-[.14em] text-[#f06445]">{index}</p><div><h2 className="mb-5 text-2xl font-bold tracking-[-.05em]">{title}</h2><p className="m-0 whitespace-pre-line text-[15px] leading-[1.9] text-[#c6c4c0]">{value}</p></div></div></section>;
}

function ImageFigure({ image, featured = false }: { image: ProjectImage; featured?: boolean }) {
  return <figure className={`group relative m-0 overflow-hidden border border-white/10 bg-[#171717] ${featured ? 'aspect-video w-full' : 'aspect-[4/3]'}`} data-reveal>
    <Image className="object-cover object-top transition duration-700 ease-out group-hover:scale-[1.035]" src={imageSource(image.url)} alt={image.alt} fill sizes={featured ? '(max-width: 760px) 100vw, 90vw' : '(max-width: 560px) 100vw, 50vw'} quality={90} priority={featured} />
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414]/70 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
    {image.caption && <figcaption className="absolute inset-x-0 bottom-0 translate-y-1 px-5 py-4 text-xs leading-5 text-[#f4f2ee] opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">{image.caption}</figcaption>}
  </figure>;
}

function ProjectLink({ label, url, primary = false }: { label: string; url: string; primary?: boolean }) {
  return <a className={`group inline-flex min-h-11 items-center justify-between gap-5 border px-4 py-3 text-[11px] font-bold uppercase tracking-[.08em] transition duration-300 active:scale-[.97] ${primary ? 'border-[#f06445] bg-[#f06445] text-white hover:bg-[#ff7959]' : 'border-white/15 text-[#d3d1cd] hover:border-[#f06445] hover:bg-[#f06445] hover:text-white'}`} href={url} target="_blank" rel="noreferrer"><span>{label}</span><ArrowUpRight size={15} strokeWidth={1.8} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a>;
}

function metaRows(project: Project) { return [['Role', project.role], ['Client', project.client], ['Year', project.year?.toString()], ['Status', project.status]].filter((entry): entry is [string, string] => Boolean(entry[1])); }

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug: id } = await params;
  const project = await getProjectById(id);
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
  ].filter(([, items]) => items?.length) as [string, string[]][];
  const links = [
    project.liveUrl ? { label: 'Open live product', url: project.liveUrl, primary: true } : null,
    ...project.links.map((link) => ({ label: link.label, url: link.url })),
    ...project.githubUrls.map((url, index) => ({ label: `GitHub${project.githubUrls.length > 1 ? ` ${index + 1}` : ''}`, url })),
    project.repositoryUrl ? { label: 'Repository', url: project.repositoryUrl } : null,
    project.caseStudyUrl ? { label: 'Case study', url: project.caseStudyUrl } : null,
  ].filter((link): link is { label: string; url: string; primary?: boolean } => Boolean(link));
  const dates = [project.startedAt, project.completedAt].filter(Boolean);

  return <main className="mx-auto w-[min(1440px,calc(100%-112px))] max-[1020px]:w-[min(1440px,calc(100%-72px))] max-[760px]:w-[calc(100%-36px)] max-[420px]:w-[calc(100%-28px)]">
    <SiteNav />
    <article className="pb-28 max-[760px]:pb-20">
      <div className="flex items-center justify-between border-b border-white/10 py-5" data-reveal>
        <Link className="group inline-flex items-center gap-2 text-[11px] font-bold text-[#c6c4c0] transition-colors hover:text-[#f06445]" href="/projects"><ArrowLeft size={15} className="transition-transform duration-300 group-hover:-translate-x-1" /> All projects</Link>
        <span className="font-mono text-[9px] uppercase tracking-[.14em] text-[#777773]">Case study / {project.category || 'Full stack'}</span>
      </div>

      <header className="relative overflow-hidden border-b border-white/10 py-16 max-[760px]:py-11" data-reveal>
        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border border-[#f06445]/20 bg-[#f06445]/[.04] blur-[1px]" aria-hidden="true" />
        <div className="relative grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div><p className="mb-6 font-mono text-[10px] font-semibold uppercase tracking-[.16em] text-[#f06445]">Selected work {project.year ? `· ${project.year}` : ''}</p><h1 className="m-0 max-w-[1050px] break-words text-[clamp(54px,10vw,142px)] font-black leading-[.84] tracking-[-.095em]" data-motion="title">{project.name}<span className="text-[#f06445]">.</span></h1><p className="mb-0 mt-8 max-w-[700px] text-[clamp(17px,2vw,23px)] leading-[1.65] text-[#b5b3af]" data-motion="copy">{project.summary}</p></div>
          <div className="flex flex-col gap-3 lg:pb-1">{links.slice(0, 1).map((link) => <ProjectLink key={link.url} {...link} />)}{project.projectTypes?.length ? <div className="flex flex-wrap gap-2 pt-2" aria-label="Project types">{project.projectTypes.map((type) => <span className="border border-[#f06445]/40 px-3 py-2 font-mono text-[10px] text-[#f28a73]" key={type}>{type === 'ai' || type === 'ml' ? type.toUpperCase() : type.replaceAll('-', ' ')}</span>)}</div> : null}<div className="flex flex-wrap gap-2 pt-2">{project.technologies.map((technology) => <span className="border border-white/10 px-3 py-2 font-mono text-[10px] text-[#d3d1cd] transition-colors duration-300 hover:border-[#f06445] hover:bg-[#f06445] hover:text-white" key={technology}>{technology}</span>)}</div></div>
        </div>
      </header>

      {project.coverImage?.url && <div className="mb-16 pt-10 max-[760px]:mb-10 max-[760px]:pt-7"><ImageFigure image={project.coverImage} featured /></div>}

      <div className="grid grid-cols-[minmax(0,1fr)_300px] gap-20 max-[900px]:grid-cols-1 max-[900px]:gap-10">
        <div className="min-w-0">
          <section className="pb-12" data-reveal><div className="grid gap-5 sm:grid-cols-[110px_minmax(0,1fr)]"><p className="m-0 font-mono text-[10px] font-semibold tracking-[.14em] text-[#f06445]">01 / Brief</p><div><h2 className="mb-5 text-3xl font-bold tracking-[-.06em]">Built to move work forward.</h2><p className="m-0 max-w-[820px] whitespace-pre-line text-[15px] leading-[1.95] text-[#c6c4c0]">{project.description || project.summary}</p></div></div></section>
          {project.metrics.length > 0 && <section className="mb-2 grid grid-cols-2 gap-px border border-white/10 bg-white/10 sm:grid-cols-3" data-reveal aria-label="Project results">{project.metrics.map((metric) => <div className="group bg-[#222221] p-5 transition-colors duration-300 hover:bg-[#f06445]" key={`${metric.label}-${metric.value}`}><p className="m-0 text-2xl font-bold tracking-[-.05em] transition-transform duration-300 group-hover:-translate-y-0.5">{metric.value}</p><p className="mb-0 mt-2 font-mono text-[9px] uppercase tracking-[.1em] text-[#898984] transition-colors group-hover:text-white/75">{metric.label}</p></div>)}</section>}
          <DetailSection index="02 / Highlights" title="What shipped" items={project.highlights} />
          <DetailSection index="03 / Features" title="The useful details" items={project.features} />
          {project.featureDetails?.length > 0 && <section className="border-t border-white/10 py-9" data-reveal><div className="grid gap-5 sm:grid-cols-[110px_minmax(0,1fr)]"><p className="m-0 font-mono text-[10px] font-semibold tracking-[.14em] text-[#f06445]">03 / Features</p><div><h2 className="mb-5 text-2xl font-bold tracking-[-.05em]">The useful details</h2><div className="grid gap-3 sm:grid-cols-2">{project.featureDetails.map((feature) => <article className="border border-white/10 bg-white/[.025] p-4" key={`${feature.title}-${feature.description}`}><h3 className="m-0 text-sm font-bold text-[#f4f2ee]">{feature.title}</h3><p className="mb-0 mt-2 text-sm leading-6 text-[#9c9b98]">{feature.description}</p></article>)}</div></div></div></section>}
          <CopySection index="04 / Problem" title="The problem and the response" value={project.problemSolution?.problemStatement} />
          <CopySection index="04 / Solution" title="Proposed solution" value={project.problemSolution?.proposedSolution} />
          <CopySection index="04 / Audience" title="Who it serves" value={project.problemSolution?.targetAudience} />
          <CopySection index="04 / Motivation" title="Why I built it" value={project.problemSolution?.whyBuilt} />
          {project.architecture && <><CopySection index="05 / Architecture" title="Architecture overview" value={project.architecture.overview} />{project.architecture.diagramUrl && <ImageFigure image={{ url: project.architecture.diagramUrl, alt: project.architecture.diagramAlt || 'Architecture diagram' }} featured />}</>}
          <CopySection index="06 / Outcomes" title="Project outcomes" value={project.projectOutcomes} />
          <CopySection index="06 / Achievements" title="Achievements" value={project.achievements} />
          <CopySection index="06 / Learnings" title="Lessons learned" value={project.lessonsLearned} />
          {project.challengeDetails?.length > 0 && <section className="border-t border-white/10 py-9" data-reveal><div className="grid gap-5 sm:grid-cols-[110px_minmax(0,1fr)]"><p className="m-0 font-mono text-[10px] font-semibold tracking-[.14em] text-[#f06445]">07 / Challenges</p><div><h2 className="mb-5 text-2xl font-bold tracking-[-.05em]">Where the thinking mattered</h2><div className="space-y-5">{project.challengeDetails.map((challenge) => <article key={`${challenge.title}-${challenge.problem}`}><h3 className="m-0 text-base font-bold">{challenge.title}</h3><p className="mb-0 mt-2 text-sm leading-6 text-[#c6c4c0]"><strong>Problem:</strong> {challenge.problem}</p><p className="mb-0 mt-2 text-sm leading-6 text-[#c6c4c0]"><strong>Solution:</strong> {challenge.solution}</p>{challenge.technicalExplanation && <p className="mb-0 mt-2 text-sm leading-6 text-[#9c9b98]">{challenge.technicalExplanation}</p>}</article>)}</div></div></div></section>}
          {project.futureImprovements?.length > 0 && <section className="border-t border-white/10 py-9" data-reveal><div className="grid gap-5 sm:grid-cols-[110px_minmax(0,1fr)]"><p className="m-0 font-mono text-[10px] font-semibold tracking-[.14em] text-[#f06445]">08 / Next</p><div><h2 className="mb-5 text-2xl font-bold tracking-[-.05em]">Future improvements</h2><ul className="m-0 list-none space-y-3 p-0">{project.futureImprovements.map((improvement) => <li className="border border-white/10 p-4" key={`${improvement.title}-${improvement.description}`}><h3 className="m-0 text-sm font-bold">{improvement.title}{improvement.priority && <span className="ml-2 font-mono text-[9px] uppercase text-[#f06445]">{improvement.priority}</span>}</h3><p className="mb-0 mt-2 text-sm leading-6 text-[#9c9b98]">{improvement.description}</p></li>)}</ul></div></div></section>}
          <DetailSection index="04 / Challenges" title="Where the thinking mattered" items={project.challenges} />
          <DetailSection index="05 / Outcomes" title="The result" items={project.outcomes} />
          {project.gallery.length > 0 && <section className="border-t border-white/10 py-10" data-reveal><div className="mb-6 flex items-end justify-between"><div><p className="mb-2 font-mono text-[10px] uppercase tracking-[.14em] text-[#f06445]">06 / Visual proof</p><h2 className="m-0 text-3xl font-bold tracking-[-.06em]">Inside the build.</h2></div><span className="font-mono text-[10px] text-[#777773]">{project.gallery.length.toString().padStart(2, '0')} frames</span></div><div className="grid grid-cols-2 gap-4 max-[560px]:grid-cols-1">{project.gallery.map((image, index) => <ImageFigure image={image} key={`${image.url}-${index}`} />)}</div></section>}
        </div>

        <aside className="space-y-9" aria-label="Project details">
          {metaRows(project).length > 0 && <section className="border-t border-white/10 pt-5" data-reveal><h2 className="mb-5 font-mono text-[10px] uppercase tracking-[.14em] text-[#f06445]">Project details</h2><dl className="m-0 space-y-4">{metaRows(project).map(([label, value]) => <div className="flex justify-between gap-4 border-b border-white/[.06] pb-3" key={label}><dt className="text-xs text-[#777773]">{label}</dt><dd className="m-0 text-right text-xs text-[#d3d1cd]">{value}</dd></div>)}</dl></section>}
          {dates.length > 0 && <section className="border-t border-white/10 pt-5" data-reveal><h2 className="mb-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.14em] text-[#f06445]"><CalendarDays size={14} /> Timeline</h2><div className="relative ml-1 border-l border-[#f06445]/40 pl-5">{project.startedAt && <div className="mb-5"><p className="m-0 text-[10px] uppercase tracking-wider text-[#777773]">Started</p><p className="mt-1 text-sm text-[#d3d1cd]">{project.startedAt}</p></div>}{project.completedAt && <div><p className="m-0 text-[10px] uppercase tracking-wider text-[#777773]">Completed</p><p className="mt-1 text-sm text-[#d3d1cd]">{project.completedAt}</p></div>}</div></section>}
          {stackGroups.length > 0 && <section className="border-t border-white/10 pt-5" data-reveal><h2 className="mb-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.14em] text-[#f06445]"><Layers3 size={14} /> Build system</h2><div className="space-y-6">{stackGroups.map(([group, items]) => <div key={group}><h3 className="mb-3 text-[10px] font-bold uppercase tracking-[.08em] text-[#777773]">{group}</h3><ul className="m-0 flex list-none flex-wrap gap-2 p-0">{items.map((item) => <li className="border border-white/10 px-3 py-2 text-xs text-[#c6c4c0] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#f06445] hover:bg-[#f06445] hover:text-white" key={item}>{item}</li>)}</ul></div>)}</div></section>}
          {links.length > 1 && <section className="border-t border-white/10 pt-5" data-reveal><h2 className="mb-4 font-mono text-[10px] uppercase tracking-[.14em] text-[#f06445]">Explore the work</h2><div className="grid gap-2">{links.slice(1).map((link) => <ProjectLink key={link.url} {...link} />)}</div></section>}
        </aside>
      </div>
    </article>
  </main>;
}
