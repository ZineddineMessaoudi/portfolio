'use client';

export default function SlugError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-96 flex-col items-center justify-center px-6 text-center">
      <h1 className="mb-2 text-2xl font-bold text-fg">Page introuvable</h1>
      <p className="mb-6 text-sm text-fg-muted">
        {error.message || "Cette page n'a pas pu être chargée."}
      </p>
      <button
        onClick={reset}
        className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-accent-dim"
      >
        Réessayer
      </button>
    </div>
  );
}
