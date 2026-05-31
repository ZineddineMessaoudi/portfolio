import Link from 'next/link';
import { adminGetProjects, adminGetContacts } from '@/services/adminService';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const [projects, contacts] = await Promise.all([
    adminGetProjects().catch(() => []),
    adminGetContacts().catch(() => []),
  ]);

  const stats = [
    { label: 'Projets', value: projects.length, href: '/admin/projects' },
    { label: 'Messages', value: contacts.length, href: '/admin/contacts' },
  ];

  return (
    <div className="p-8">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-fg">Tableau de bord</h1>
        <p className="mt-1 text-sm text-fg-muted">Bienvenue Zineddine.</p>
      </header>

      <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, href }) => (
          <Link
            key={label}
            href={href}
            className="rounded-lg border border-stroke bg-surface p-5 transition-colors hover:border-accent"
          >
            <p className="text-3xl font-bold tabular-nums text-fg">{value}</p>
            <p className="mt-1 text-sm text-fg-muted">{label}</p>
          </Link>
        ))}
      </div>

      <section aria-labelledby="quick-actions-heading">
        <h2 id="quick-actions-heading" className="mb-4 text-sm font-medium uppercase tracking-wider text-fg-muted">
          Actions rapides
        </h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/projects/new"
            className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-canvas transition-colors hover:bg-accent-dim focus-visible:ring-2 focus-visible:ring-accent"
          >
            + Nouveau projet
          </Link>
          <Link
            href="/admin/contacts"
            className="rounded-md border border-stroke px-4 py-2 text-sm text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg focus-visible:ring-2 focus-visible:ring-accent"
          >
            Voir les messages
          </Link>
        </div>
      </section>
    </div>
  );
}
