import { Suspense } from 'react';
import { BlocksRenderer } from '@strapi/blocks-react-renderer';
import { getPageBySlug } from '@/services/pageService';
import Link from 'next/link';
import { RecentProjects } from '@/components/RecentProjects';

export const revalidate = 3600;

const STACK = [
  'TypeScript', 'React', 'Angular', 'Next.js', 'Node.js',
  'PHP', 'Symfony', 'PostgreSQL', 'Docker', 'Git',
];

async function PageContent() {
  const slug = process.env.NEXT_PUBLIC_HOME_SLUG ?? 'homepage';
  const page = await getPageBySlug(slug).catch(() => null);

  if (!page?.content) return null;

  return (
    <section className="border-t border-stroke py-16" aria-label="À propos">
      <div className="mx-auto max-w-5xl px-6">
        <article className="prose">
          <BlocksRenderer content={page.content} />
        </article>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Hero display */}
      <section className="border-b border-stroke" aria-labelledby="hero-heading">
        <div className="mx-auto max-w-5xl px-6 pb-16 pt-15 lg:pt-15">
          <h1
            id="hero-heading"
            className="text-display text-fg animate-in"
            style={{ animationDelay: '0ms' }}
          >
            ZINEDDINE
            <br />
            MESSAOUDI
          </h1>

          <div
            className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 animate-in"
            style={{ animationDelay: '90ms' }}
          >
            <p className="text-lg text-fg-muted">Développeur Web & Mobile</p>
            <span aria-hidden="true" className="text-stroke">·</span>
            <p className="font-mono text-sm text-fg-muted">
              PHP · TypeScript · SQL · Architecture
            </p>
          </div>

          {/* Stack */}
          <section className="border-t border-stroke py-10 animate-in" aria-labelledby="stack-heading"
               style={{ animationDelay: '130ms' }}
          >
            <div className="max-w-5xl">
              <h2 id="stack-heading" className="text-label text-fg-muted mb-2">
                Stack
              </h2>
              <ul
                  className="flex flex-wrap gap-x-6 gap-y-2"
                  aria-label="Technologies maîtrisées"
              >
                {STACK.map((tech) => (
                    <li key={tech} className="font-mono text-sm text-fg-muted">
                      {tech}
                    </li>
                ))}
              </ul>
            </div>
          </section>

          <div
            className="flex flex-wrap gap-3 animate-in"
            style={{ animationDelay: '180ms' }}
          >
            <Link
              href="/projects"
              className="rounded bg-accent px-5 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-accent-dim focus-visible:ring-2 focus-visible:ring-accent"
            >
              Voir les projets
            </Link>
            <Link
              href="/contact"
              className="rounded border border-stroke px-5 py-2.5 text-sm font-medium text-fg-muted transition-colors hover:border-accent hover:text-accent focus-visible:ring-2 focus-visible:ring-accent"
            >
              Me contacter
            </Link>
          </div>
        </div>
      </section>

      {/* Project index — Client Component, lit le Zustand store (zéro skeleton en revisite) */}
      <RecentProjects />

      {/* Strapi page content */}
      <Suspense fallback={null}>
        <PageContent />
      </Suspense>
    </>
  );
}
