import 'server-only';
import { strapiClient } from '@/lib/graphql-client';
import type { Project, ProjectsResponse } from '@/types/strapi';

const GET_PROJECTS = `
  query GetProjects($ownerId: String!, $locale: I18NLocaleCode, $search: String) {
    projects(
      filters: {
        owner_tag: { eq: $ownerId }
        or: [
          { title: { containsi: $search } }
          { excerpt: { containsi: $search } }
          { technologies: { containsi: $search } }
        ]
      }
      locale: $locale
    ) {
      documentId
      title
      description
      excerpt
      content
      images {
        documentId
        url
        alternativeText
        width
        height
      }
      technologies
      url
      year
      owner_tag
      locale
    }
  }`;

const GET_PROJECTS_ALL = `
  query GetProjectsAll($ownerId: String!, $locale: I18NLocaleCode) {
    projects(filters: { owner_tag: { eq: $ownerId } }, locale: $locale) {
      documentId
      title
      description
      excerpt
      content
      images {
        documentId
        url
        alternativeText
        width
        height
      }
      technologies
      url
      year
      owner_tag
      locale
    }
  }`;

const GET_PROJECT_BY_ID = `
  query GetProject($documentId: ID!, $locale: I18NLocaleCode) {
    project(documentId: $documentId, locale: $locale) {
      documentId
      title
      description
      excerpt
      content
      images {
        documentId
        url
        alternativeText
        width
        height
        formats
      }
      technologies
      url
      year
      owner_tag
      locale
    }
  }`;

// Lectures publiques NON cachées côté serveur (`strapiClient` = no-store).
// Garantit que toute mutation admin (ajout, édition) est visible immédiatement
// sur la prochaine requête. Le cache "instantané" pour l'UX se fait côté client
// via le Zustand store (pattern SWR : afficher cache + refetch en background).

export async function getProjectById(
  documentId: string,
  locale: string = 'fr',
): Promise<Project | null> {
  const data = await strapiClient.request<{ project: Project | null }>(
    GET_PROJECT_BY_ID,
    { documentId, locale },
  );
  return data.project;
}

export async function getProjects(
  locale: string = 'fr',
  search?: string,
): Promise<ProjectsResponse> {
  if (search && search.trim()) {
    return strapiClient.request<ProjectsResponse>(GET_PROJECTS, {
      ownerId: process.env.NEXT_PUBLIC_OWNER_TAG!,
      locale,
      search: search.trim(),
    });
  }

  return strapiClient.request<ProjectsResponse>(GET_PROJECTS_ALL, {
    ownerId: process.env.NEXT_PUBLIC_OWNER_TAG!,
    locale,
  });
}
