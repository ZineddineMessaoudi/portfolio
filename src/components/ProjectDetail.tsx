'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BlocksRenderer } from '@strapi/blocks-react-renderer';
import { useProjectsStore } from '@/store/projectsStore';
import { fetchProjectById } from '@/services/projectClientService';
import { getDevImage } from '@/lib/devImages';
import type { Project } from '@/types/strapi';

interface Props {
  id: string;
}

function ProjectDetailSkeleton() {
  return (
    <div
      className="mx-auto max-w-5xl px-6 py-12"
      role="status"
      aria-label="Chargement du projet"
    >
      <div className="mb-10 h-3 w-32 animate-pulse rounded-sm bg-surface-2" />
      <div className="lg:grid lg:grid-cols-[1fr_200px] lg:gap-16">
        <div>
          <div className="mb-4 h-10 w-3/4 animate-pulse rounded-sm bg-surface-2" />
          <div className="mb-10 h-5 w-1/2 animate-pulse rounded-sm bg-surface-2" />
          <div className="mb-10 aspect-[16/9] w-full animate-pulse rounded border border-stroke bg-surface-2" />
          <div className="space-y-2">
            <div className="h-4 animate-pulse rounded-sm bg-surface-2" />
            <div className="h-4 w-11/12 animate-pulse rounded-sm bg-surface-2" />
            <div className="h-4 w-4/5 animate-pulse rounded-sm bg-surface-2" />
          </div>
        </div>
        <div className="mt-10 space-y-6 lg:mt-0">
          <div>
            <div className="mb-2 h-3 w-12 animate-pulse rounded-sm bg-surface-2" />
            <div className="h-4 w-16 animate-pulse rounded-sm bg-surface-2" />
          </div>
          <div>
            <div className="mb-2 h-3 w-12 animate-pulse rounded-sm bg-surface-2" />
            <div className="space-y-1.5">
              <div className="h-3 w-20 animate-pulse rounded-sm bg-surface-2" />
              <div className="h-3 w-16 animate-pulse rounded-sm bg-surface-2" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectDetailView({ project }: { project: Project }) {
  const hero = getDevImage(project.documentId, 'hero');
  const heroAlt = `Illustration du projet ${project.title}`;
  const techs = project.technologies?.split(',').filter(Boolean) ?? [];
  const hasRichContent =
    Array.isArray(project.content) && project.content.length > 0;

  return (
    <article className="mx-auto max-w-5xl px-6 py-12">
      <nav aria-label="Fil d'Ariane" className="mb-10">
        <ol className="flex items-center gap-1.5 font-mono text-xs text-fg-muted">
          <li>
            <Link href="/projects" className="transition-colors hover:text-accent">
              Projets
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="truncate text-fg">{project.title}</li>
        </ol>
      </nav>

      <div className="lg:grid lg:grid-cols-[1fr_200px] lg:gap-16">
        <div>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-fg lg:text-5xl">
            {project.title}
          </h1>
          {project.excerpt && (
            <p className="mb-10 text-lg leading-relaxed text-fg-muted">
              {project.excerpt}
            </p>
          )}

          <div className="mb-10 overflow-hidden rounded border border-stroke">
            <Image
              src={hero.src}
              alt={heroAlt}
              width={1200}
              height={630}
              placeholder="blur"
              blurDataURL={hero.blurDataURL}
              className="w-full object-cover"
            />
          </div>

          {project.description && (
            <section aria-labelledby="description-heading" className="mb-10">
              <h2 id="description-heading" className="text-label text-fg-muted mb-4">
                À propos du projet
              </h2>
              <p className="whitespace-pre-line text-base leading-relaxed text-fg">
                {project.description}
              </p>
            </section>
          )}

          {hasRichContent && (
            <section aria-labelledby="content-heading">
              <h2 id="content-heading" className="text-label text-fg-muted mb-6">
                Détails
              </h2>
              <div className="prose">
                <BlocksRenderer content={project.content} />
              </div>
            </section>
          )}
        </div>

        <aside className="mt-10 self-start border-t border-stroke pt-8 lg:mt-0 lg:border-t-0 lg:pt-0 lg:sticky lg:top-20">
          {project.year && (
            <div className="mb-6">
              <p className="text-label text-fg-muted mb-2">Année</p>
              <p className="font-mono text-sm text-fg">{project.year}</p>
            </div>
          )}

          {techs.length > 0 && (
            <div className="mb-6">
              <p className="text-label text-fg-muted mb-2">Stack</p>
              <ul className="space-y-1.5">
                {techs.map((t) => (
                  <li key={t} className="font-mono text-sm text-fg-muted">
                    {t.trim()}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.url && (
            <div className="mb-8">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded bg-accent px-4 py-2 text-sm font-medium text-canvas transition-colors hover:bg-accent-dim focus-visible:ring-2 focus-visible:ring-accent"
                aria-label={`Voir le projet ${project.title} en ligne (ouvre un nouvel onglet)`}
              >
                Voir en ligne
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            </div>
          )}

          <div className="border-t border-stroke pt-6">
            <Link
              href="/projects"
              className="font-mono text-xs text-fg-muted transition-colors hover:text-accent focus-visible:ring-2 focus-visible:ring-accent"
            >
              ← Tous les projets
            </Link>
          </div>
        </aside>
      </div>
    </article>
  );
}

export function ProjectDetail({ id }: Props) {
  // SWR : cache affiché instantanément + refetch à chaque montage.
  const cached = useProjectsStore((s) => s.byId[id]);
  const hydrateOne = useProjectsStore((s) => s.hydrateOne);

  const [fetched, setFetched] = useState<{ id: string; data: Project } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Priorité : données fraîches > cache > null (skeleton).
  const project: Project | null =
    (fetched?.id === id ? fetched.data : null) ?? cached ?? null;

  useEffect(() => {
    // Toujours refetch à chaque montage.
    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;

    fetchProjectById(id, ctrl.signal)
      .then((data) => {
        setFetched({ id, data });
        hydrateOne(data);
        setError(null);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message);
      });

    return () => ctrl.abort();
  }, [id, hydrateOne]);

  if (error && !project) {
    return (
      <div className="mx-auto max-w-5xl px-6 py-12" role="alert">
        <p className="font-mono text-sm text-red-500">{error}</p>
        <Link href="/projects" className="mt-3 inline-block font-mono text-xs text-accent">
          ← Tous les projets
        </Link>
      </div>
    );
  }

  if (!project) return <ProjectDetailSkeleton />;

  return <ProjectDetailView project={project} />;
}
