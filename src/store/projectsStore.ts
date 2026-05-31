import { create } from 'zustand';
import type { Project } from '@/types/strapi';

/**
 * Cache client-side des projets (pattern stale-while-revalidate).
 *
 * - `byQuery[search]` : liste filtrée par recherche (clé "" = tous).
 * - `byId[documentId]` : projet individuel.
 *
 * Les composants affichent le cache **instantanément** (pas de skeleton)
 * et lancent un refetch en arrière-plan à chaque montage. Quand le fetch
 * répond, l'UI s'update si la donnée a changé.
 *
 * Avantages :
 *   • zéro skeleton sur revisite
 *   • zéro délai pour voir les mutations admin (sub-seconde)
 *
 * In-memory uniquement : reset au reload de la page.
 */
interface ProjectsStore {
  byQuery: Record<string, Project[]>;
  byId: Record<string, Project>;

  hydrateList: (query: string, projects: Project[]) => void;
  hydrateOne: (project: Project) => void;
}

export const useProjectsStore = create<ProjectsStore>((set) => ({
  byQuery: {},
  byId: {},

  hydrateList: (query, projects) =>
    set((s) => ({
      byQuery: { ...s.byQuery, [query]: projects },
    })),

  hydrateOne: (project) =>
    set((s) => ({
      byId: { ...s.byId, [project.documentId]: project },
    })),
}));
