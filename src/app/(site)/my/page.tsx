import { getPageBySlug } from '@/services/pageService';

export default async function MyPage() {
  const page = await getPageBySlug('aide-chris').catch(() => null);
  return <h1>{page?.title ?? 'Page introuvable'}</h1>;
}