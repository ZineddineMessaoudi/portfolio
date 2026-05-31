import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Envoyez-moi un message.',
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-12 border-b border-stroke pb-8">
        <h1 className="text-4xl font-bold tracking-tight text-fg lg:text-5xl">Contact</h1>
        <p className="mt-3 text-fg-muted">
          Une question, une opportunité, un projet. Je vous réponds rapidement.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_280px]">
        <section aria-labelledby="form-heading">
          <h2 id="form-heading" className="sr-only">Formulaire de contact</h2>
          <ContactForm />
        </section>

        <aside>
          <div className="space-y-8">
            <div>
              <p className="text-label text-fg-muted mb-3">Email</p>
              <a
                href="mailto:contact.zmessaoudi@gmail.com"
                className="font-mono text-sm text-fg transition-colors hover:text-accent"
              >
                contact.zmessaoudi@gmail.com
              </a>
            </div>

            <div>
              <p className="text-label text-fg-muted mb-3">Réseaux</p>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://github.com/ZineddineMessaoudi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm text-fg-muted transition-colors hover:text-accent"
                    aria-label="GitHub (ouvre un nouvel onglet)"
                  >
                    GitHub →
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com/in/zineddine-messaoudi-8a51b62b6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm text-fg-muted transition-colors hover:text-accent"
                    aria-label="LinkedIn (ouvre un nouvel onglet)"
                  >
                    LinkedIn →
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
