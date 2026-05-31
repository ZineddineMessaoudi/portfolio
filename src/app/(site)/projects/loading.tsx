import { SkeletonGrid } from '@/components/SkeletonCard';

export default function ProjectsLoading() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12" role="status" aria-label="Chargement des projets">
      <header className="mb-10 border-b border-stroke pb-8">
        <h1 className="text-4xl font-bold tracking-tight text-fg lg:text-5xl">Projets</h1>
        <p className="mt-3 text-fg-muted">Mes réalisations en développement web et logiciel.</p>
      </header>
      <div className="mb-8 h-9 w-full max-w-xs animate-pulse rounded bg-surface-2" />
      <SkeletonGrid count={5} />
    </div>
  );
}
