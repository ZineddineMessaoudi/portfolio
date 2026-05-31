import 'server-only';
import { strapiClientCached } from '@/lib/graphql-client';
import type { Page, PageResponse } from '@/types/strapi';

const GET_PAGES = `
  query GetPages($filters: PageFiltersInput, $locale: I18NLocaleCode) {
    pages(filters: $filters, locale: $locale) {
      documentId
      title
      slug
      excerpt
      content
      seo_description
      owner_tag
      locale
    }
  }`;

export async function getPages(locale: string = 'fr'): Promise<Page[]> {
  const { pages } = await strapiClientCached.request<PageResponse>(GET_PAGES, {
    locale,
    filters: { owner_tag: { eq: process.env.NEXT_PUBLIC_OWNER_TAG } },
  });
  return pages;
}

export async function getPageBySlug(slug: string, locale: string = 'fr'): Promise<Page | undefined> {
  const { pages } = await strapiClientCached.request<PageResponse>(GET_PAGES, {
    locale,
    filters: {
      slug: { eq: slug },
      owner_tag: { eq: process.env.NEXT_PUBLIC_OWNER_TAG },
    },
  });
  return pages[0];
}
