'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-96 flex-col items-center justify-center px-6 text-center">
      <p aria-hidden="true" className="mb-4 font-mono text-5xl text-stroke">!</p>
      <h1 className="mb-2 text-2xl font-bold text-fg">Une erreur est survenue</h1>
      <p className="mb-6 max-w-sm text-sm text-fg-muted">
        {error.message || "Quelque chose s'est mal passé. Veuillez réessayer."}
      </p>
      <button
        onClick={reset}
        className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-accent-dim focus-visible:ring-2 focus-visible:ring-accent"
      >
        Réessayer
      </button>
    </div>
  );
}
