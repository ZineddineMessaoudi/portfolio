export function SkeletonCard() {
  return (
    <div
      aria-hidden="true"
      className="flex items-center gap-4 border-b border-stroke py-3"
    >
      <div className="h-10 w-16 shrink-0 animate-pulse rounded bg-surface-2" />
      <div className="h-3 w-6 shrink-0 animate-pulse rounded-sm bg-surface-2" />
      <div className="h-4 flex-1 animate-pulse rounded-sm bg-surface-2" />
      <div className="hidden h-3 w-28 animate-pulse rounded-sm bg-surface-2 sm:block" />
      <div className="h-3 w-8 animate-pulse rounded-sm bg-surface-2" />
      <div className="h-3 w-3 animate-pulse rounded-sm bg-surface-2" />
    </div>
  );
}

export function SkeletonGrid({ count = 5 }: { count?: number }) {
  return (
    <section aria-label="Chargement des projets" aria-busy="true">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </section>
  );
}
