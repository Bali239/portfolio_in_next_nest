import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteNav } from '@/components/layout/SiteNav';
import { getProjectBySlug } from '@/lib/api/projects';
import type { Project, ProjectImage } from '@/lib/api/projects';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: 'Project not found | Developer Portfolio' };
  return {
    title: `${project.name} | Developer Portfolio`,
    description: project.summary,
    openGraph: project.coverImage?.url ? { images: [{ url: project.coverImage.url, alt: project.coverImage.alt }] } : undefined,
  };
}

function imageSource(url: string) {
  return /^(https?:|data:|\/)/i.test(url) ? url : `/${url}`;
}

function DetailSection({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <section className="border-t border-white/10 py-8" aria-label={title}>
      <h2 className="mb-5 font-mono text-[10px] font-semibold uppercase tracking-[.14em] text-[#f06445]">{title}</h2>
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
        {items.map((item) => <li className="border border-white/10 bg-white/[.025] px-3 py-2 text-[13px] leading-5 text-[#d3d1cd]" key={item}>{item}</li>)}
      </ul>
    </section>
  );
}

function ImageFigure({ image, featured = false }: { image: ProjectImage; featured?: boolean }) {
  return (
    <figure className={`m-0 overflow-hidden border border-white/10 bg-[#171717] ${featured ? 'w-full' : ''}`}>
      <img
        className={`block w-full ${featured ? 'aspect-video object-cover object-top' : 'aspect-[4/3] object-cover object-top'}`}
        src={imageSource(image.url)}
        alt={image.alt}
        loading={featured ? 'eager' : 'lazy'}
        fetchPriority={featured ? 'high' : 'auto'}
      />
      {image.caption && <figcaption className="border-t border-white/10 px-4 py-3 text-xs leading-5 text-[#9c9b98]">{image.caption}</figcaption>}
    </figure>
  );
}

function metaRows(project: Project) {
  return [
    ['Category', project.category], ['Role', project.role], ['Client', project.client],
    ['Year', project.year?.toString()], ['Started', project.startedAt], ['Completed', project.completedAt], ['Duration', project.duration], ['Status', project.status],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const stackGroups = Object.entries(project.stack ?? {}).filter(([, items]) => items?.length);
  const projectLinks = [
    ['Live project', project.liveUrl], ['Repository', project.repositoryUrl], ['Case study', project.caseStudyUrl],
    ...project.githubUrls.map((url, index) => [`GitHub${project.githubUrls.length > 1 ? ` ${index + 1}` : ''}`, url] as [string, string]),
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));
  const gallery = project.gallery ?? [];

  return (
    <main className="mx-auto w-[min(1440px,calc(100%-112px))] max-[1020px]:w-[min(1440px,calc(100%-72px))] max-[760px]:w-[calc(100%-36px)] max-[420px]:w-[calc(100%-28px)]">
      <SiteNav />
      <article className="pb-28 max-[760px]:pb-20">
        <div className="flex items-center justify-between border-b border-white/10 py-5">
          <Link className="inline-flex items-center gap-2 text-[11px] font-bold text-[#c6c4c0] transition-colors hover:text-[#f06445]" href="/projects"><span aria-hidden="true">←</span> All projects</Link>
          <span className="font-mono text-[9px] uppercase tracking-[.14em] text-[#777773]">{project.featured ? 'Featured project' : 'Project case study'}</span>
        </div>

        <header className="grid grid-cols-[minmax(0,1fr)_minmax(220px,.32fr)] items-end gap-10 py-16 max-[760px]:grid-cols-1 max-[760px]:gap-6 max-[760px]:py-11">
          <div>
            <p className="mb-5 font-mono text-[10px] font-semibold uppercase tracking-[.15em] text-[#f06445]">{project.category || 'Selected work'}{project.year ? ` · ${project.year}` : ''}</p>
            <h1 className="m-0 max-w-[1050px] break-words text-[clamp(52px,9vw,120px)] font-black leading-[.88] tracking-[-.085em]">{project.name}<span className="text-[#f06445]">.</span></h1>
            <p className="mb-0 mt-7 max-w-[760px] text-[clamp(16px,2vw,21px)] leading-[1.7] text-[#b5b3af]">{project.summary}</p>
          </div>
          <div className="flex flex-wrap gap-2 max-[760px]:mt-2">
            {project.technologies.map((technology) => <span className="border border-white/10 px-3 py-2 font-mono text-[10px] text-[#d3d1cd]" key={technology}>{technology}</span>)}
          </div>
        </header>

        {project.coverImage?.url && <div className="mb-12"><ImageFigure image={project.coverImage} featured /></div>}

        <div className="grid grid-cols-[minmax(0,1fr)_300px] gap-16 max-[900px]:grid-cols-1 max-[900px]:gap-10">
          <div className="min-w-0">
            <section className="pb-10" aria-labelledby="project-overview">
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[.14em] text-[#f06445]">01 / Overview</p>
              <h2 id="project-overview" className="mb-5 text-3xl font-bold tracking-[-.05em]">The project</h2>
              <p className="m-0 max-w-[820px] whitespace-pre-line text-[15px] leading-[1.9] text-[#c6c4c0]">{project.description || project.summary}</p>
            </section>

            {project.metrics.length > 0 && <section className="grid grid-cols-2 gap-px border border-white/10 bg-white/10 sm:grid-cols-3" aria-label="Project results">
              {project.metrics.map((metric) => <div className="bg-[#222221] p-5" key={`${metric.label}-${metric.value}`}><p className="m-0 text-2xl font-bold tracking-[-.05em] text-[#f4f2ee]">{metric.value}</p><p className="mb-0 mt-2 font-mono text-[9px] uppercase tracking-[.1em] text-[#898984]">{metric.label}</p></div>)}
            </section>}

            <DetailSection title="Highlights" items={project.highlights} />
            <DetailSection title="Features" items={project.features} />
            <DetailSection title="Challenges" items={project.challenges} />
            <DetailSection title="Outcomes" items={project.outcomes} />

            {gallery.length > 0 && <section className="border-t border-white/10 py-8" aria-labelledby="project-gallery">
              <div className="mb-5 flex items-end justify-between"><div><p className="mb-2 font-mono text-[10px] uppercase tracking-[.14em] text-[#f06445]">Visuals</p><h2 id="project-gallery" className="m-0 text-2xl font-bold tracking-[-.05em]">Project gallery</h2></div><span className="font-mono text-[10px] text-[#777773]">{gallery.length.toString().padStart(2, '0')} images</span></div>
              <div className="grid grid-cols-2 gap-4 max-[560px]:grid-cols-1">{gallery.map((image, index) => <ImageFigure image={image} key={`${image.url}-${index}`} />)}</div>
            </section>}
          </div>

          <aside className="space-y-9" aria-label="Project details">
            {metaRows(project).length > 0 && <section className="border-t border-white/10 pt-5"><h2 className="mb-5 font-mono text-[10px] uppercase tracking-[.14em] text-[#f06445]">Project details</h2><dl className="m-0 space-y-4">{metaRows(project).map(([label, value]) => <div className="flex justify-between gap-4 border-b border-white/[.06] pb-3" key={label}><dt className="text-xs text-[#777773]">{label}</dt><dd className="m-0 text-right text-xs text-[#d3d1cd]">{value}</dd></div>)}</dl></section>}
            {stackGroups.length > 0 && <section className="border-t border-white/10 pt-5"><h2 className="mb-5 font-mono text-[10px] uppercase tracking-[.14em] text-[#f06445]">Technology stack</h2><div className="space-y-5">{stackGroups.map(([group, items]) => <div key={group}><h3 className="mb-2 text-[10px] font-bold uppercase tracking-[.08em] text-[#777773]">{group}</h3><p className="m-0 text-xs leading-6 text-[#c6c4c0]">{items.join(' · ')}</p></div>)}</div></section>}
            <DetailSection title="Libraries" items={project.libraries} />
            <DetailSection title="Tools used" items={project.stack.tools} />
            {projectLinks.length > 0 && <section className="border-t border-white/10 pt-5"><h2 className="mb-4 font-mono text-[10px] uppercase tracking-[.14em] text-[#f06445]">Explore</h2><ul className="m-0 list-none space-y-3 p-0">{projectLinks.map(([label, url]) => <li key={`${label}-${url}`}><a className="inline-flex items-center gap-2 text-sm font-medium text-[#d3d1cd] transition-colors hover:text-[#f06445]" href={url} target="_blank" rel="noreferrer">{label}<span aria-hidden="true">↗</span></a></li>)}</ul></section>}
          </aside>
        </div>

        <details className="mt-14 border-t border-white/10 pt-5 text-xs text-[#777773]"><summary className="cursor-pointer font-mono uppercase tracking-[.1em] hover:text-[#c6c4c0]">Project record</summary><dl className="mt-5 grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4">{[
          ['Slug', project.slug], ['ID', project.id], ['Featured', String(project.featured)], ['Published', String(project.published)], ['Display order', String(project.order)], ['Created', project.createdAt ? new Date(project.createdAt).toLocaleDateString('en') : undefined], ['Updated', project.updatedAt ? new Date(project.updatedAt).toLocaleDateString('en') : undefined],
        ].filter((entry): entry is [string, string] => Boolean(entry[1])).map(([label, value]) => <div key={label}><dt className="mb-1 font-mono text-[9px] uppercase tracking-[.1em]">{label}</dt><dd className="m-0 break-all text-[#c6c4c0]">{value}</dd></div>)}</dl></details>
      </article>
    </main>
  );
}
