'use client';

import { useActionState, startTransition } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ProjectFormSchema, type ProjectFormData } from '@/schemas/project.schema';
import type { AdminActionState } from '@/actions/adminActions';
import type { StrapiRestProject } from '@/types/strapi';

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-fg">
        {label}
        {required && <span aria-hidden="true" className="ml-1 text-red-500">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass =
  'w-full rounded-md border border-stroke bg-canvas px-3.5 py-2 text-sm text-fg placeholder:text-fg-muted transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent aria-invalid:border-red-500';

interface ProjectFormProps {
  action: (prev: AdminActionState | null, formData: FormData) => Promise<AdminActionState>;
  defaultValues?: Partial<StrapiRestProject>;
  submitLabel?: string;
}

export function ProjectForm({ action, defaultValues, submitLabel = 'Enregistrer' }: ProjectFormProps) {
  const [state, dispatch, isPending] = useActionState<AdminActionState | null, FormData>(
    action,
    null,
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(ProjectFormSchema),
    defaultValues: {
      title: defaultValues?.title ?? '',
      description: defaultValues?.description ?? '',
      excerpt: defaultValues?.excerpt ?? '',
      technologies: defaultValues?.technologies ?? '',
      url: defaultValues?.url ?? '',
      year: defaultValues?.year,
    },
  });

  const onSubmit = handleSubmit((data) => {
    const formData = new FormData();
    Object.entries(data).forEach(([k, v]) => {
      if (v !== undefined && v !== '') formData.append(k, String(v));
    });
    startTransition(() => dispatch(formData));
  });

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <Field id="proj-title" label="Titre" required error={errors.title?.message}>
        <input
          id="proj-title"
          type="text"
          aria-required="true"
          aria-invalid={!!errors.title}
          aria-describedby={errors.title ? 'proj-title-error' : undefined}
          placeholder="Mon super projet"
          {...register('title')}
          className={inputClass}
        />
      </Field>

      <Field id="proj-excerpt" label="Extrait" required error={errors.excerpt?.message}>
        <input
          id="proj-excerpt"
          type="text"
          aria-required="true"
          aria-invalid={!!errors.excerpt}
          aria-describedby={errors.excerpt ? 'proj-excerpt-error' : undefined}
          placeholder="Description courte affichée sur la carte"
          {...register('excerpt')}
          className={inputClass}
        />
      </Field>

      <Field id="proj-description" label="Description complète" required error={errors.description?.message}>
        <textarea
          id="proj-description"
          rows={5}
          aria-required="true"
          aria-invalid={!!errors.description}
          aria-describedby={errors.description ? 'proj-description-error' : undefined}
          placeholder="Description détaillée du projet"
          {...register('description')}
          className={`${inputClass} resize-y`}
        />
      </Field>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="proj-technologies" label="Technologies" error={errors.technologies?.message}>
          <input
            id="proj-technologies"
            type="text"
            aria-invalid={!!errors.technologies}
            placeholder="React, TypeScript, Node.js"
            {...register('technologies')}
            className={inputClass}
          />
        </Field>

        <Field id="proj-year" label="Année" error={errors.year?.message}>
          <input
            id="proj-year"
            type="number"
            aria-invalid={!!errors.year}
            placeholder={String(new Date().getFullYear())}
            min={2000}
            max={2030}
            {...register('year', { valueAsNumber: true })}
            className={inputClass}
          />
        </Field>
      </div>

      <Field id="proj-url" label="URL du projet" error={errors.url?.message}>
        <input
          id="proj-url"
          type="url"
          aria-invalid={!!errors.url}
          aria-describedby={errors.url ? 'proj-url-error' : undefined}
          placeholder="https://mon-projet.com"
          {...register('url')}
          className={inputClass}
        />
      </Field>

      {state && !state.success && (
        <div role="alert" className="rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500">
          {state.message}
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-md bg-accent px-5 py-2 text-sm font-medium text-canvas transition-colors hover:bg-accent-dim focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-60"
        >
          {isPending ? 'Enregistrement…' : submitLabel}
        </button>
        <Link
          href="/admin/projects"
          className="rounded-md border border-stroke px-5 py-2 text-sm text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg"
        >
          Annuler
        </Link>
      </div>
    </form>
  );
}
