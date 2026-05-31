import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProjectForm } from '@/components/admin/ProjectForm';
import { adminGetProject } from '@/services/adminService';
import { updateProjectAction } from '@/actions/adminActions';

export const dynamic = 'force-dynamic';

type Params = Promise<{ id: string }>;

export default async function EditProjectPage({ params }: { params: Params }) {
  const { id } = await params;
  const project = await adminGetProject(id).catch(() => null);

  if (!project) notFound();

  const boundAction = updateProjectAction.bind(null, id);

  return (
    <div className="p-8">
      <header className="mb-6">
        <nav aria-label="Fil d'Ariane" className="mb-2">
          <ol className="flex items-center gap-1.5 text-sm text-fg-muted">
            <li>
              <Link href="/admin/projects" className="hover:text-fg">Projets</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="truncate text-fg">{project.title}</li>
          </ol>
        </nav>
        <h1 className="text-2xl font-bold text-fg">Modifier le projet</h1>
      </header>

      <div className="max-w-2xl rounded-lg border border-stroke bg-surface p-6">
        <ProjectForm
          action={boundAction}
          defaultValues={project}
          submitLabel="Enregistrer les modifications"
        />
      </div>
    </div>
  );
}
