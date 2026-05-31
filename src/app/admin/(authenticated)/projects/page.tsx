import Link from 'next/link';
import { adminGetProjects, adminDeleteProject } from '@/services/adminService';
import { revalidatePath } from 'next/cache';
import { DeleteButton } from './DeleteButton';

export const dynamic = 'force-dynamic';

async function deleteAction(formData: FormData) {
  'use server';
  const documentId = formData.get('documentId') as string;
  await adminDeleteProject(documentId);
  revalidatePath('/admin/projects');
}

export default async function AdminProjectsPage() {
  const projects = await adminGetProjects().catch(() => []);

  return (
    <div className="p-8">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-fg">Projets</h1>
        <Link
          href="/admin/projects/new"
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-canvas transition-colors hover:bg-accent-dim focus-visible:ring-2 focus-visible:ring-accent"
        >
          + Nouveau
        </Link>
      </header>

      {projects.length === 0 ? (
        <div className="rounded-lg border border-stroke bg-surface py-16 text-center">
          <p className="text-fg-muted">Aucun projet. Commencez par en créer un.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-stroke">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stroke bg-surface-2">
                <th scope="col" className="px-4 py-3 text-left font-medium text-fg">Titre</th>
                <th scope="col" className="hidden px-4 py-3 text-left font-medium text-fg sm:table-cell">Année</th>
                <th scope="col" className="hidden px-4 py-3 text-left font-medium text-fg lg:table-cell">Technologies</th>
                <th scope="col" className="px-4 py-3 text-right font-medium text-fg">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stroke bg-surface">
              {projects.map((project) => (
                <tr key={project.documentId} className="transition-colors hover:bg-surface-2">
                  <td className="px-4 py-3 font-medium text-fg">{project.title}</td>
                  <td className="hidden px-4 py-3 font-mono text-xs text-fg-muted sm:table-cell">
                    {project.year ?? '—'}
                  </td>
                  <td className="hidden max-w-xs truncate px-4 py-3 text-xs text-fg-muted lg:table-cell">
                    {project.technologies ?? '—'}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/projects/${project.documentId}/edit`}
                        className="rounded px-2.5 py-1 text-xs text-fg-muted transition-colors hover:bg-surface-2 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent"
                        aria-label={`Modifier ${project.title}`}
                      >
                        Modifier
                      </Link>
                      <DeleteButton
                        documentId={project.documentId}
                        title={project.title}
                        action={deleteAction}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
