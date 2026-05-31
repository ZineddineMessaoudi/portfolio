import type { Metadata } from 'next';
import { BlocksRenderer } from '@strapi/blocks-react-renderer';
import { getPageBySlug } from '@/services/pageService';
import { notFound } from 'next/navigation';

export const revalidate = 3600;

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPageBySlug(slug).catch(() => null);
  if (!page) return {};
  return {
    title: page.title,
    description: page.seo_description || page.excerpt,
  };
}

export default async function DynamicPage({ params }: { params: Params }) {
  const { slug } = await params;
  const page = await getPageBySlug(slug).catch(() => null);

  if (!page) notFound();

  return (
    <article className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-10 border-b border-stroke pb-8">
        <h1 className="text-4xl font-bold tracking-tight text-fg">{page.title}</h1>
        {page.excerpt && <p className="mt-3 text-fg-muted">{page.excerpt}</p>}
      </header>
      <div className="prose">
        <BlocksRenderer content={page.content} />
      </div>
    </article>
  );
}
