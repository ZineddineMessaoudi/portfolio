'use client';

export default function ProjectsError({ reset }: { reset: () => void }) {
  return (
    <div className="flex flex-col items-center py-20 text-center">
      <p aria-hidden="true" className="mb-4 font-mono text-4xl text-stroke">!</p>
      <h2 className="mb-2 text-xl font-bold text-fg">Impossible de charger les projets</h2>
      <p className="mb-6 text-sm text-fg-muted">Vérifiez votre connexion et réessayez.</p>
      <button
        onClick={reset}
        className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-accent-dim focus-visible:ring-2 focus-visible:ring-accent"
      >
        Réessayer
      </button>
    </div>
  );
}