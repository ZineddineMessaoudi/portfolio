export default function HomeLoading() {
  return (
    <div role="status" aria-label="Chargement de la page">
      <section className="border-b border-stroke">
        <div className="mx-auto max-w-5xl px-6 pb-16 pt-20 lg:pt-28">
          <div className="space-y-3">
            <div className="h-20 w-2/3 animate-pulse rounded bg-surface-2 lg:h-28" />
            <div className="h-20 w-3/4 animate-pulse rounded bg-surface-2 lg:h-28" />
          </div>
          <div className="mt-6 h-5 w-1/2 animate-pulse rounded bg-surface-2" />
          <div className="mt-8 flex gap-3">
            <div className="h-10 w-32 animate-pulse rounded bg-surface-2" />
            <div className="h-10 w-28 animate-pulse rounded bg-surface-2" />
          </div>
        </div>
      </section>
    </div>
  );
}
