import { BlocksRenderer } from '@strapi/blocks-react-renderer';
import { getPageBySlug } from '@/services/pageService';
import { getProjects } from '@/services/projectService';
import { getDevImage } from '@/lib/devImages';
import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/types/strapi';

export const revalidate = 3600;

const STACK = [
  'TypeScript', 'React', 'Angular', 'Next.js', 'Node.js',
  'PHP', 'Symfony', 'PostgreSQL', 'Docker', 'Git',
];

function ProjectRow({ project, index, delay }: { project: Project; index: number; delay: number }) {
  const techs = project.technologies
    ? project.technologies.split(',').filter(Boolean).slice(0, 3)
    : [];

  const img = getDevImage(project.documentId, 'thumb');
  const imgAlt = `Illustration du projet ${project.title}`;

  return (
    <Link
      href={`/projects/${project.documentId}`}
      className="group flex items-center gap-4 border-b border-stroke py-3 transition-colors animate-in"
      style={{ animationDelay: `${delay}ms` }}
      aria-label={`Projet : ${project.title}`}
    >
      <div className="relative h-10 w-16 shrink-0 overflow-hidden rounded bg-surface-2">
        <Image
          src={img.src}
          alt={imgAlt}
          fill
          sizes="64px"
          placeholder="blur"
          blurDataURL={img.blurDataURL}
          className="object-cover opacity-80 transition-opacity group-hover:opacity-100"
        />
      </div>
      <span className="w-7 shrink-0 font-mono text-xs text-fg-muted transition-colors group-hover:text-accent/70">
        {String(index).padStart(2, '0')}
      </span>
      <span className="flex-1 font-medium text-fg transition-colors group-hover:text-accent">
        {project.title}
      </span>
      {techs.length > 0 && (
        <span className="hidden font-mono text-xs text-fg-muted sm:block">
          {techs.map((t) => t.trim()).join(' · ')}
        </span>
      )}
      {project.year && (
        <span className="shrink-0 font-mono text-xs text-fg-muted">
          {project.year}
        </span>
      )}
      <span aria-hidden="true" className="shrink-0 font-mono text-xs text-fg-muted transition-colors group-hover:text-accent">
        →
      </span>
    </Link>
  );
}

export default async function HomePage() {
  const slug = process.env.NEXT_PUBLIC_HOME_SLUG ?? 'homepage';
  const [page, projectsData] = await Promise.all([
    getPageBySlug(slug).catch(() => null),
    getProjects().catch(() => ({ projects: [] })),
  ]);

  const recentProjects = projectsData.projects.slice(0, 4);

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

      {/* Project index */}
      {recentProjects.length > 0 && (
        <section aria-labelledby="projects-recent-heading">
          <div className="mx-auto max-w-5xl px-6">
            <div
              className="flex items-center justify-between border-b border-stroke py-3 animate-in"
              style={{ animationDelay: '240ms' }}
            >
              <h2 id="projects-recent-heading" className="text-label text-fg-muted">
                Projets récents
              </h2>
              <Link
                href="/projects"
                className="font-mono text-xs text-fg-muted transition-colors hover:text-accent"
              >
                Tous →
              </Link>
            </div>

            <ul>
              {recentProjects.map((project, i) => (
                <li key={project.documentId}>
                  <ProjectRow
                    project={project}
                    index={i + 1}
                    delay={280 + i * 55}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Strapi page content */}
      {page?.content && (
        <section className="border-t border-stroke py-16" aria-label="À propos">
          <div className="mx-auto max-w-5xl px-6">
            <article className="prose">
              <BlocksRenderer content={page.content} />
            </article>
          </div>
        </section>
      )}
    </>
  );
}
