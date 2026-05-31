import Link from 'next/link';
import { ProjectForm } from '@/components/admin/ProjectForm';
import { createProjectAction } from '@/actions/adminActions';

export default function NewProjectPage() {
  return (
    <div className="p-8">
      <header className="mb-6">
        <nav aria-label="Fil d'Ariane" className="mb-2">
          <ol className="flex items-center gap-1.5 text-sm text-fg-muted">
            <li>
              <Link href="/admin/projects" className="hover:text-fg">Projets</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-fg">Nouveau</li>
          </ol>
        </nav>
        <h1 className="text-2xl font-bold text-fg">Nouveau projet</h1>
      </header>

      <div className="max-w-2xl rounded-lg border border-stroke bg-surface p-6">
        <ProjectForm action={createProjectAction} submitLabel="Créer le projet" />
      </div>
    </div>
  );
}
