import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteNav } from '@/components/layout/SiteNav';
import { getProjectBySlug } from '@/lib/api/projects';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: 'Project not found | Developer Portfolio' };
  }

  return {
    title: `${project.name} | Developer Portfolio`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto w-[min(1440px,calc(100%-112px))] max-[1020px]:w-[min(1440px,calc(100%-72px))] max-[760px]:w-[calc(100%-36px)] max-[420px]:w-[calc(100%-28px)]">
      <SiteNav />

      <article className="min-h-[calc(100vh-79px)] py-14 pb-[108px] max-[760px]:min-h-[calc(100vh-68px)] max-[760px]:py-[42px] max-[760px]:pb-[78px]">
        <Link className="mb-[68px] inline-flex items-center gap-[9px] border-b border-transparent text-[11px] font-bold transition-colors hover:border-[#f06445] max-[760px]:mb-[54px]" href="/projects" data-motion="eyebrow">
          <span aria-hidden="true">←</span> All projects
        </Link>

        <div className="max-w-[1000px] border-b border-[rgba(244,242,238,0.16)] pb-[46px]">
          <p className="mb-[18px] flex items-center gap-[9px] font-mono text-[10px] font-semibold uppercase tracking-[0.11em] text-[#9c9b98]" data-motion="eyebrow">
            {project.featured ? 'Featured project' : 'Project'}
          </p>
          <h1 className="m-0 text-[clamp(50px,8.5vw,112px)] font-extrabold leading-[0.9] tracking-[-0.09em] max-[760px]:text-[clamp(50px,13vw,84px)]" data-motion="title">{project.name}</h1>
          <p className="mt-[25px] max-w-[660px] text-[18px] leading-[1.7] text-[#9c9b98]" data-motion="copy">{project.summary}</p>
        </div>

        <div className="grid grid-cols-[minmax(0,1.3fr)_minmax(240px,0.7fr)] gap-16 border-b border-[rgba(244,242,238,0.16)] py-11 max-[760px]:grid-cols-1 max-[760px]:gap-[34px] max-[760px]:py-[34px]" data-reveal>
          <section aria-labelledby="project-overview">
            <h2 id="project-overview" className="mb-[22px] flex items-center gap-[9px] font-mono text-[10px] font-semibold uppercase tracking-[0.11em] text-[#696967]">
              Overview
            </h2>
            <p className="m-0 max-w-[700px] whitespace-pre-line text-[14px] leading-[1.85] text-[#d3d1cd]">{project.description || project.summary}</p>
          </section>

          <section aria-labelledby="project-technologies">
            <h2 id="project-technologies" className="mb-[22px] flex items-center gap-[9px] font-mono text-[10px] font-semibold uppercase tracking-[0.11em] text-[#696967]">
              Technologies
            </h2>
            <ul className="m-0 flex list-none flex-wrap gap-[7px] p-0 font-mono text-[9px]">
              {project.technologies.map((technology) => (
                <li className="border border-[rgba(244,242,238,0.16)] px-2 py-1.5 text-[#c6c4c0]" key={technology}>{technology}</li>
              ))}
            </ul>
          </section>
        </div>

        {(project.liveUrl || project.repositoryUrl) && (
          <div className="flex flex-wrap gap-7 pt-[30px]" data-reveal>
            {project.liveUrl && (
              <a
                className="inline-flex items-center gap-[9px] border-b border-transparent text-[11px] font-bold transition-colors hover:border-[#f06445] [&>span]:text-[15px] [&>span]:text-[#f06445]"
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
              >
                Visit live project <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.repositoryUrl && (
              <a
                className="inline-flex items-center gap-[9px] border-b border-transparent text-[11px] font-bold transition-colors hover:border-[#f06445] [&>span]:text-[15px] [&>span]:text-[#f06445]"
                href={project.repositoryUrl}
                target="_blank"
                rel="noreferrer"
              >
                View source code <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        )}
      </article>
    </main>
  );
}
