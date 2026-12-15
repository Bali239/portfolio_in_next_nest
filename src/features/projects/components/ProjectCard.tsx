import Link from 'next/link';
import type { Project } from '@/lib/api/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article className="flex min-h-[340px] flex-col items-start border border-[rgba(244,242,238,0.16)] bg-[radial-gradient(ellipse_at_100%_0,rgba(240,100,69,0.08),transparent_45%),#252525] p-[clamp(22px,3.2vw,38px)] transition duration-200 hover:-translate-y-1 hover:border-[rgba(240,100,69,0.52)] max-[760px]:min-h-[300px]" data-reveal>
      <div className="flex w-full items-center justify-between font-mono text-[9px] uppercase tracking-[0.08em] text-[#696967]">
        <span>{(index + 1).toString().padStart(2, '0')}</span>
        <span className="text-[#f06445]">
          {project.featured ? 'Featured' : 'Selected work'}
        </span>
      </div>
      <h2 className="mb-3 mt-[68px] text-[clamp(30px,4vw,48px)] font-extrabold leading-none tracking-[-0.075em] max-[760px]:mt-[54px]">
        <Link className="transition-colors duration-200 hover:text-[#f06445]" href={`/projects/${encodeURIComponent(project.slug)}`}>
          {project.name}
        </Link>
      </h2>
      <p className="m-0 max-w-[580px] text-[13px] leading-[1.7] text-[#9c9b98]">{project.summary}</p>
      <ul className="m-0 mt-[22px] flex list-none flex-wrap gap-[7px] p-0 font-mono text-[9px]" aria-label={`${project.name} technologies`}>
        {project.technologies.map((technology) => (
          <li className="border border-[rgba(244,242,238,0.16)] px-2 py-1.5 text-[#c6c4c0]" key={technology}>{technology}</li>
        ))}
      </ul>
      <Link
        className="mt-auto inline-flex w-fit items-center gap-[9px] border-b border-transparent pt-[26px] text-[11px] font-bold transition-colors duration-200 hover:border-[#f06445] hover:text-[#f4f2ee] [&>span]:text-[15px] [&>span]:text-[#f06445]"
        href={`/projects/${encodeURIComponent(project.slug)}`}
      >
        View case study <span aria-hidden="true">↗</span>
      </Link>
    </article>
  );
}
