'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useProjectsStore } from '@/store/projectsStore';
import { fetchProjects } from '@/services/projectClientService';
import { ProjectCard } from '@/components/ProjectCard';
import { SkeletonGrid } from '@/components/SkeletonCard';
import type { Project } from '@/types/strapi';

function ProjectsListInner() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') ?? '';

  // SWR : on lit toujours le cache (affichage instantané), et on refetch
  // en arrière-plan à chaque montage pour avoir la donnée fraîche.
  const cached = useProjectsStore((s) => s.byQuery[query]);
  const hydrateList = useProjectsStore((s) => s.hydrateList);

  const [fetched, setFetched] = useState<{ query: string; data: Project[] } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Priorité : données fraîches > cache > null (skeleton).
  const projects: Project[] | null =
    (fetched?.query === query ? fetched.data : null) ?? cached ?? null;

  useEffect(() => {
    // Toujours refetch à chaque montage (et à chaque changement de query).
    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;

    fetchProjects({ search: query || undefined, signal: ctrl.signal })
      .then((data) => {
        setFetched({ query, data });
        hydrateList(query, data);
        setError(null);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message);
      });

    return () => ctrl.abort();
  }, [query, hydrateList]);

  if (error && !projects) {
    return (
      <div className="py-16" role="alert">
        <p className="font-mono text-sm text-red-500">{error}</p>
      </div>
    );
  }

  // Pas de cache + fetch en cours → skeleton.
  if (projects === null) {
    return <SkeletonGrid count={5} />;
  }

  if (projects.length === 0) {
    return (
      <div className="py-16" role="status">
        <p className="font-mono text-sm text-fg-muted">
          {query
            ? `Aucun résultat pour "${query}".`
            : 'Aucun projet disponible pour le moment.'}
        </p>
        {!query && (
          <Link
            href="/contact"
            className="mt-3 inline-block font-mono text-xs text-accent transition-colors hover:text-accent-dim"
          >
            Me contacter →
          </Link>
        )}
      </div>
    );
  }

  return (
    <>
      {query && (
        <p className="mb-4 font-mono text-xs text-fg-muted" role="status" aria-live="polite">
          {projects.length} résultat{projects.length !== 1 ? 's' : ''} pour{' '}
          <strong className="text-fg">&ldquo;{query}&rdquo;</strong>
        </p>
      )}
      <section aria-label={`${projects.length} projet${projects.length > 1 ? 's' : ''}`}>
        <ul>
          {projects.map((project, i) => (
            <li key={project.documentId}>
              <ProjectCard project={project} index={i + 1} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

// useSearchParams nécessite Suspense en App Router.
export function ProjectsList() {
  return (
    <Suspense fallback={<SkeletonGrid count={5} />}>
      <ProjectsListInner />
    </Suspense>
  );
}
