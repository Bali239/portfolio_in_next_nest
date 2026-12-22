
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/api/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
}

function formatProjectType(type: string) {
  return type
    .replaceAll('-', ' ')
    .replace(/\bai\b/gi, 'AI')
    .replace(/\bml\b/gi, 'ML')
    .replace(/\bui\b/gi, 'UI')
    .replace(/\bux\b/gi, 'UX')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const projectPath = `/projects/${encodeURIComponent(project.slug ?? project.id)}`;

  const projectTypes = [
    ...new Set(
      (project.projectTypes ?? [])
        .map((type) => type?.trim())
        .filter((type): type is string => Boolean(type)),
    ),
  ];

  const technologies = [
    ...new Set(
      (project.technologies ?? [])
        .map((technology) => technology?.trim())
        .filter((technology): technology is string => Boolean(technology)),
    ),
  ];

  return (
    <article
      data-reveal
      className="group flex min-w-0 flex-col"
    >
      {/* Project visual */}
      <Link
        href={projectPath}
        aria-label={`View ${project.name} project`}
        className="relative block overflow-hidden bg-[#1b1b1a] outline-none focus-visible:ring-2 focus-visible:ring-[#f06445] focus-visible:ring-offset-4 focus-visible:ring-offset-[#171717]"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          {project.coverImage?.url ? (
            <Image
              src={project.coverImage.url}
              alt={project.coverImage.alt || `${project.name} preview`}
              fill
              sizes="(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 45vw"
              quality={85}
              priority={index < 2}
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
          ) : (
            <div className="grid h-full place-items-center bg-[radial-gradient(ellipse_at_50%_100%,rgba(240,100,69,0.14),transparent_65%)]">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#77736e]">
                Project preview
              </span>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10 opacity-60 transition-opacity duration-500 group-hover:opacity-30" />

          <span className="absolute left-4 top-4 font-mono text-[10px] tracking-wider text-white/80">
            {String(index + 1).padStart(2, '0')}
            <span className="mx-2 text-[#f06445]">/</span>
            PROJECT
          </span>

          <span className="absolute bottom-4 right-4 grid size-10 translate-y-2 place-items-center border border-white/30 bg-black/35 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight size={19} />
          </span>
        </div>
      </Link>

      {/* Project information */}
      <div className="flex flex-1 flex-col pt-6">
        {projectTypes.length > 0 && (
          <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
            {projectTypes.map((type, typeIndex) => (
              <span
                key={type}
                className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#f06445]"
              >
                {typeIndex > 0 && (
                  <span className="mr-3 text-white/20">/</span>
                )}
                {formatProjectType(type)}
              </span>
            ))}
          </div>
        )}

        <h2 className="m-0 max-w-[600px] text-[clamp(27px,3.2vw,40px)] font-bold leading-[1.05] tracking-[-0.055em] text-[#f4f2ee] transition-colors duration-300 group-hover:text-white">
          <Link
            href={projectPath}
            className="outline-none focus-visible:text-[#f06445]"
          >
            {project.name}
          </Link>
        </h2>

        {project.summary && (
          <p className="mb-0 mt-3 max-w-[560px] text-[13px] leading-[1.8] text-[#a09e99]">
            {project.summary}
          </p>
        )}

        {/* Technologies */}
        {technologies.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-x-3 gap-y-2">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="text-[10px] font-medium tracking-wide text-[#777570] transition-colors duration-200 group-hover:text-[#aaa7a1]"
              >
                {technology}
              </span>
            ))}
          </div>
        )}

        {/* Case study link */}
        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
          <Link
            href={projectPath}
            className="group/link inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#d4d1ca] transition-colors duration-200 hover:text-[#f06445] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f06445]"
          >
            Explore project
            <ArrowUpRight
              size={15}
              className="text-[#f06445] transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
            />
          </Link>

          <span className="font-mono text-[9px] uppercase tracking-wider text-[#66645f]">
            Case study
          </span>
        </div>
      </div>
    </article>
  );
}
