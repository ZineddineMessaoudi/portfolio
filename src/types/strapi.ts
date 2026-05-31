import { type BlocksContent } from '@strapi/blocks-react-renderer';

export interface StrapiImageFormat {
  url: string;
  width: number;
  height: number;
  size: number;
}

export interface StrapiImage {
  documentId: string;
  url: string;
  alternativeText: string | null;
  width?: number;
  height?: number;
  formats?: {
    thumbnail?: StrapiImageFormat;
    small?: StrapiImageFormat;
    medium?: StrapiImageFormat;
    large?: StrapiImageFormat;
  };
}

export interface Page {
  documentId: string;
  title: string;
  slug: string;
  excerpt: string;
  content: BlocksContent;
  seo_description: string;
  owner_tag: string;
  locale: string;
}

export interface Article {
  documentId: string;
  title: string;
  slug: string;
  excerpt: string;
  content?: BlocksContent;
  cover?: StrapiImage | null;
  owner_tag: string;
  locale: string;
}

export interface Project {
  documentId: string;
  title: string;
  description: string;
  excerpt: string;
  content: BlocksContent;
  images?: StrapiImage[];
  technologies?: string;
  url?: string | null;
  year?: number;
  owner_tag: string;
  locale: string;
}

export interface Contact {
  documentId: string;
  name: string;
  email: string;
  subject?: string | null;
  message: string;
  owner_tag: string;
  createdAt?: string;
}

export type CreateContactInput = Omit<Contact, 'documentId' | 'owner_tag' | 'createdAt'>;

// GraphQL Response Wrappers
export type PageResponse = {
  pages: Page[];
};

export type ArticleResponse = {
  articles: Article[];
};

export type ProjectsResponse = {
  projects: Project[];
};

export type ContactResponse = {
  contacts: Contact[];
};

// Strapi v5 REST API shapes
export interface StrapiRestProject {
  id: number;
  documentId: string;
  title: string;
  description: string;
  excerpt: string;
  technologies?: string;
  url?: string;
  year?: number;
  owner_tag: string;
  createdAt: string;
  updatedAt: string;
}

export interface StrapiRestContact {
  id: number;
  documentId: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  owner_tag: string;
  createdAt: string;
}

export interface StrapiListMeta {
  pagination: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}

export interface StrapiListResponse<T> {
  data: T[];
  meta: StrapiListMeta;
}

export interface StrapiSingleResponse<T> {
  data: T;
  meta: Record<string, unknown>;
}

// Type for Next.js fetch caching options passed to graphql-request
export type NextFetchRequestConfig = {
  next?: { tags?: string[]; revalidate?: number | false };
  cache?: RequestCache;
};
