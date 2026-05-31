import type { Project, ProjectsResponse } from '@/types/strapi';

/**
 * Service client-side pour appeler les routes API internes.
 * Les routes API (/api/projects/*) traduisent les appels vers Strapi côté serveur
 * (ainsi le token Strapi reste secret).
 */

interface FetchProjectsOptions {
  search?: string;
  signal?: AbortSignal;
}

export async function fetchProjects({
  search,
  signal,
}: FetchProjectsOptions = {}): Promise<Project[]> {
  const url = search
    ? `/api/projects?q=${encodeURIComponent(search)}`
    : '/api/projects';

  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new Error(`Erreur ${res.status} sur ${url}`);
  }

  const data = (await res.json()) as ProjectsResponse;
  return data.projects;
}

export async function fetchProjectById(
  id: string,
  signal?: AbortSignal,
): Promise<Project> {
  const res = await fetch(`/api/projects/${id}`, { signal });
  if (!res.ok) {
    throw new Error(`Erreur ${res.status} sur /api/projects/${id}`);
  }
  const data = (await res.json()) as { project: Project };
  return data.project;
}
