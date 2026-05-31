import Image from 'next/image';
import Link from 'next/link';
import { getDevImage } from '@/lib/devImages';
import type { Project } from '@/types/strapi';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const techs = project.technologies
    ? project.technologies.split(',').filter(Boolean).slice(0, 3)
    : [];

  const img = getDevImage(project.documentId, 'thumb');
  const imgAlt = `Illustration du projet ${project.title}`;

  return (
    <article className="group border-b border-stroke">
      <Link
        href={`/projects/${project.documentId}`}
        className="flex items-center gap-4 py-3 transition-colors"
        aria-label={`Projet : ${project.title}`}
      >
        <div className="relative h-10 w-16 shrink-0 overflow-hidden rounded bg-surface-2">
          <Image
            src={img.src}
            alt={imgAlt}
            fill
            sizes="64px"
            placeholder="blur"
            blurDataURL={img.blurDataURL}
            className="object-cover opacity-80 transition-opacity group-hover:opacity-100"
          />
        </div>

        <span className="w-7 shrink-0 font-mono text-xs text-fg-muted transition-colors group-hover:text-accent/70">
          {String(index).padStart(2, '0')}
        </span>

        <h2 className="flex-1 font-medium text-fg transition-colors group-hover:text-accent">
          {project.title}
        </h2>

        {techs.length > 0 && (
          <p className="hidden font-mono text-xs text-fg-muted sm:block" aria-label="Technologies">
            {techs.map((t) => t.trim()).join(' · ')}
          </p>
        )}

        {project.year && (
          <span className="shrink-0 font-mono text-xs text-fg-muted">
            {project.year}
          </span>
        )}

        <span
          aria-hidden="true"
          className="shrink-0 font-mono text-xs text-fg-muted transition-colors group-hover:text-accent"
        >
          →
        </span>
      </Link>
    </article>
  );
}
