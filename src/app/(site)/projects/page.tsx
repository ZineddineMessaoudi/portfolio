import type { Metadata } from 'next';
import { ProjectsList } from '@/components/ProjectsList';
import { ProjectsFilterBar } from './FilterBar';

export const metadata: Metadata = {
  title: 'Projets',
  description: 'Mes réalisations en développement web et logiciel.',
};

// Page server component : ne fetch pas la data.
// Le fetch se fait côté client dans <ProjectsList />, qui utilise le store
// Zustand comme cache (cf src/store/projectsStore.ts). C'est volontaire pour
// rendre visible le rôle du store dans la démo.
export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-10 border-b border-stroke pb-8">
        <h1 className="text-4xl font-bold tracking-tight text-fg lg:text-5xl">
          Projets
        </h1>
        <p className="mt-3 text-fg-muted">
          Mes réalisations en développement web et logiciel.
        </p>
      </header>
      <ProjectsFilterBar />
      <ProjectsList />
    </div>
  );
}
