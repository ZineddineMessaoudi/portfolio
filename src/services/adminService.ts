import 'server-only';
import { strapiRest } from '@/lib/strapiRest';
import type {
  StrapiRestProject,
  StrapiRestContact,
  StrapiListResponse,
  StrapiSingleResponse,
} from '@/types/strapi';
import type { ProjectFormData } from '@/schemas/project.schema';

const OWNER = process.env.NEXT_PUBLIC_OWNER_TAG!;

export async function adminGetProjects(): Promise<StrapiRestProject[]> {
  const res = await strapiRest.get<StrapiListResponse<StrapiRestProject>>(
    `/projects?filters[owner_tag][$eq]=${OWNER}&pagination[pageSize]=100&sort[0]=createdAt:desc`,
  );
  return res.data;
}

export async function adminGetProject(documentId: string): Promise<StrapiRestProject> {
  const res = await strapiRest.get<StrapiSingleResponse<StrapiRestProject>>(
    `/projects/${documentId}`,
  );
  return res.data;
}

export async function adminCreateProject(data: ProjectFormData): Promise<void> {
  await strapiRest.post<StrapiSingleResponse<StrapiRestProject>>('/projects', {
    data: { ...data, owner_tag: OWNER, locale: 'fr', content: [] },
  });
}

export async function adminUpdateProject(
  documentId: string,
  data: ProjectFormData,
): Promise<void> {
  await strapiRest.put<StrapiSingleResponse<StrapiRestProject>>(
    `/projects/${documentId}`,
    { data },
  );
}

export async function adminDeleteProject(documentId: string): Promise<void> {
  await strapiRest.del<unknown>(`/projects/${documentId}`);
}

export async function adminGetContacts(): Promise<StrapiRestContact[]> {
  const res = await strapiRest.get<StrapiListResponse<StrapiRestContact>>(
    `/contacts?filters[owner_tag][$eq]=${OWNER}&pagination[pageSize]=100&sort[0]=createdAt:desc`,
  );
  return res.data;
}
