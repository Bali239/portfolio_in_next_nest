import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/api/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const projectPath = `/projects/${encodeURIComponent(project.slug ?? project.id)}`;

  return (
    <article
      className="group flex min-h-[430px] flex-col items-start overflow-hidden border border-[rgba(244,242,238,0.16)] bg-[radial-gradient(ellipse_at_100%_0,rgba(240,100,69,0.08),transparent_45%),#252525] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[rgba(240,100,69,0.55)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.28)] max-[760px]:min-h-[380px]"
      data-reveal
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[rgba(244,242,238,0.12)] bg-[#1b1b1b]">
        {project.coverImage?.url ? (
          <Link
            className="relative block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#f06445]"
            href={projectPath}
            aria-label={`View ${project.name}`}
          >
            <Image
              className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
              src={project.coverImage.url}
              alt={project.coverImage.alt}
              fill
              sizes="(max-width: 760px) 100vw, 50vw"
              quality={90}
              priority={index < 2}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1b1b1b]/65 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-90"
            />
          </Link>
        ) : (
          <div className="grid h-full place-items-center bg-[radial-gradient(ellipse_at_50%_100%,rgba(240,100,69,0.16),transparent_60%)] font-mono text-[9px] uppercase tracking-[.16em] text-[#696967]">
            Project preview
          </div>
        )}
        <span className="pointer-events-none absolute left-4 top-4 bg-[#1d1d1d]/85 px-2.5 py-2 font-mono text-[9px] uppercase tracking-[.08em] text-[#c6c4c0] backdrop-blur-xs">
          {(index + 1).toString().padStart(2, '0')}
        </span>
      </div>

      <div className="flex w-full flex-1 flex-col items-start p-[clamp(22px,3.2vw,34px)]">
        <h2 className="mb-3 mt-3 text-[clamp(28px,3.8vw,46px)] font-extrabold leading-none tracking-[-0.075em] max-[760px]:mt-2">
          <Link
            className="transition-colors duration-200 hover:text-[#f06445]"
            href={projectPath}
          >
            {project.name}
          </Link>
        </h2>

        <p className="m-0 max-w-[580px] text-[13px] leading-[1.7] text-[#9c9b98]">
          {project.summary}
        </p>

        {project.projectTypes?.length ? (
          <ul
            className="m-0 mt-4 flex list-none flex-wrap gap-[7px] p-0 font-mono text-[9px]"
            aria-label={`${project.name} project types`}
          >
            {project.projectTypes.map((type) => (
              <li
                className="border border-[#f06445]/40 px-2 py-1.5 text-[#f28a73]"
                key={type}
              >
                {type === 'ai' || type === 'ml'
                  ? type.toUpperCase()
                  : type.replaceAll('-', ' ')}
              </li>
            ))}
          </ul>
        ) : null}

        <ul
          className="m-0 mt-[20px] flex list-none flex-wrap gap-[7px] p-0 font-mono text-[9px]"
          aria-label={`${project.name} technologies`}
        >
          {project.technologies.map((technology) => (
            <li
              className="border border-[rgba(244,242,238,0.16)] px-2 py-1.5 text-[#c6c4c0] transition-colors duration-200 group-hover:border-[rgba(244,242,238,0.28)]"
              key={technology}
            >
              {technology}
            </li>
          ))}
        </ul>

        <Link
          className="mt-auto inline-flex w-fit items-center gap-2 border-b border-transparent pt-[26px] text-[11px] font-bold transition-colors duration-200 hover:border-[#f06445] hover:text-[#f4f2ee] active:scale-[0.98]"
          href={projectPath}
        >
          <span>View case study</span>
          <ArrowUpRight
            size={15}
            aria-hidden="true"
            className="text-[#f06445] transition-transform duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>
    </article>
  );
}
