'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useProjectsStore } from '@/store/projectsStore';
import { fetchProjects } from '@/services/projectClientService';
import { getDevImage } from '@/lib/devImages';
import type { Project } from '@/types/strapi';

function ProjectRow({ project, index, delay }: { project: Project; index: number; delay: number }) {
  const techs = project.technologies
    ? project.technologies.split(',').filter(Boolean).slice(0, 3)
    : [];
  const img = getDevImage(project.documentId, 'thumb');

  return (
    <Link
      href={`/projects/${project.documentId}`}
      className="group flex items-center gap-4 border-b border-stroke py-3 transition-colors animate-in"
      style={{ animationDelay: `${delay}ms` }}
      aria-label={`Projet : ${project.title}`}
    >
      <div className="relative h-10 w-16 shrink-0 overflow-hidden rounded bg-surface-2">
        <Image
          src={img.src}
          alt={`Illustration du projet ${project.title}`}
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
      <span className="flex-1 font-medium text-fg transition-colors group-hover:text-accent">
        {project.title}
      </span>
      {techs.length > 0 && (
        <span className="hidden font-mono text-xs text-fg-muted sm:block">
          {techs.map((t) => t.trim()).join(' · ')}
        </span>
      )}
      {project.year && (
        <span className="shrink-0 font-mono text-xs text-fg-muted">{project.year}</span>
      )}
      <span aria-hidden="true" className="shrink-0 font-mono text-xs text-fg-muted transition-colors group-hover:text-accent">
        →
      </span>
    </Link>
  );
}

function Skeleton() {
  return (
    <section aria-label="Chargement des projets récents">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex items-center justify-between border-b border-stroke py-3">
          <div className="h-3 w-24 animate-pulse rounded bg-surface-2" />
          <div className="h-3 w-10 animate-pulse rounded bg-surface-2" />
        </div>
        <ul>
          {Array.from({ length: 4 }).map((_, i) => (
            <li key={i} className="flex items-center gap-4 border-b border-stroke py-3">
              <div className="h-10 w-16 shrink-0 animate-pulse rounded bg-surface-2" />
              <div className="h-3 w-6 animate-pulse rounded bg-surface-2" />
              <div className="h-3 flex-1 animate-pulse rounded bg-surface-2" />
              <div className="hidden h-3 w-24 animate-pulse rounded bg-surface-2 sm:block" />
              <div className="h-3 w-8 animate-pulse rounded bg-surface-2" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function RecentProjects() {
  const cached = useProjectsStore((s) => s.byQuery['']);
  const hydrateList = useProjectsStore((s) => s.hydrateList);
  const [fetched, setFetched] = useState<Project[] | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;

    fetchProjects({ signal: ctrl.signal })
      .then((data) => {
        setFetched(data);
        hydrateList('', data);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setFetched([]);
      });

    return () => ctrl.abort();
  }, [hydrateList]);

  // Affiche le cache instantanément, les données fraîches dès qu'elles arrivent.
  const projects = fetched ?? cached ?? null;

  if (projects === null) return <Skeleton />;
  if (projects.length === 0) return null;

  const recent = projects.slice(0, 4);

  return (
    <section aria-labelledby="projects-recent-heading">
      <div className="mx-auto max-w-5xl px-6">
        <div
          className="flex items-center justify-between border-b border-stroke py-3 animate-in"
          style={{ animationDelay: '240ms' }}
        >
          <h2 id="projects-recent-heading" className="text-label text-fg-muted">
            Projets récents
          </h2>
          <Link
            href="/projects"
            className="font-mono text-xs text-fg-muted transition-colors hover:text-accent"
          >
            Tous →
          </Link>
        </div>
        <ul>
          {recent.map((project, i) => (
            <li key={project.documentId}>
              <ProjectRow project={project} index={i + 1} delay={280 + i * 55} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
