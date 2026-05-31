import { adminGetContacts } from '@/services/adminService';

export const dynamic = 'force-dynamic';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export default async function AdminContactsPage() {
  const contacts = await adminGetContacts().catch(() => []);

  return (
    <div className="p-8">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-fg">Messages</h1>
        <p className="mt-1 text-sm text-fg-muted">{contacts.length} message{contacts.length !== 1 ? 's' : ''} reçu{contacts.length !== 1 ? 's' : ''}.</p>
      </header>

      {contacts.length === 0 ? (
        <div className="rounded-lg border border-stroke bg-surface py-16 text-center">
          <p className="text-fg-muted">Aucun message pour le moment.</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {contacts.map((contact) => (
            <li
              key={contact.documentId}
              className="rounded-lg border border-stroke bg-surface p-5 transition-colors hover:border-stroke"
            >
              <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-medium text-fg">{contact.name}</p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-sm text-accent hover:underline"
                  >
                    {contact.email}
                  </a>
                </div>
                {contact.createdAt && (
                  <time
                    dateTime={contact.createdAt}
                    className="shrink-0 font-mono text-xs text-fg-muted"
                  >
                    {formatDate(contact.createdAt)}
                  </time>
                )}
              </div>

              {contact.subject && (
                <p className="mb-2 text-sm font-medium text-fg-muted">
                  Sujet : {contact.subject}
                </p>
              )}

              <p className="whitespace-pre-wrap text-sm text-fg-muted leading-relaxed">
                {contact.message}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
