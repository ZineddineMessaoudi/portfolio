export default function ProjectDetailLoading() {
  return (
    <article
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
          <div className="mb-3 h-3 w-24 animate-pulse rounded-sm bg-surface-2" />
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
              <div className="h-3 w-14 animate-pulse rounded-sm bg-surface-2" />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
