'use server';

import { revalidatePath, revalidateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import {
  adminCreateProject,
  adminUpdateProject,
  adminDeleteProject,
} from '@/services/adminService';
import { ProjectFormSchema } from '@/schemas/project.schema';
import type { ProjectFormData } from '@/schemas/project.schema';

export interface AdminActionState {
  success: boolean;
  message: string;
  errors?: Partial<Record<keyof ProjectFormData, string[]>>;
}

export async function createProjectAction(
  _prev: AdminActionState | null,
  formData: FormData,
): Promise<AdminActionState> {
  const yearRaw = formData.get('year');
  const raw = {
    title: formData.get('title'),
    description: formData.get('description'),
    excerpt: formData.get('excerpt'),
    technologies: formData.get('technologies') || undefined,
    url: formData.get('url') || undefined,
    year: yearRaw ? Number(yearRaw) : undefined,
  };

  const parsed = ProjectFormSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      message: 'Veuillez corriger les erreurs.',
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    await adminCreateProject(parsed.data);
    revalidateTag('strapi', 'max');             // invalide le Data Cache GraphQL
    revalidatePath('/projects');         // invalide le Route Cache de la page
    revalidatePath('/admin/projects');
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    console.error('createProjectAction:', detail);
    return { success: false, message: detail };
  }

  redirect('/admin/projects');
}

export async function updateProjectAction(
  documentId: string,
  _prev: AdminActionState | null,
  formData: FormData,
): Promise<AdminActionState> {
  const yearRaw = formData.get('year');
  const raw = {
    title: formData.get('title'),
    description: formData.get('description'),
    excerpt: formData.get('excerpt'),
    technologies: formData.get('technologies') || undefined,
    url: formData.get('url') || undefined,
    year: yearRaw ? Number(yearRaw) : undefined,
  };

  const parsed = ProjectFormSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      message: 'Veuillez corriger les erreurs.',
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    await adminUpdateProject(documentId, parsed.data);
    revalidateTag('strapi', 'max');             // invalide le Data Cache GraphQL
    revalidatePath('/projects');         // invalide le Route Cache de la page
    revalidatePath('/admin/projects');
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    console.error('updateProjectAction:', detail);
    return { success: false, message: detail };
  }

  redirect('/admin/projects');
}

export async function deleteProjectAction(documentId: string): Promise<void> {
  await adminDeleteProject(documentId);
  revalidateTag('strapi', 'max');
  revalidatePath('/projects');
  revalidatePath('/admin/projects');
}
