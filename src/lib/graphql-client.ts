import { GraphQLClient } from 'graphql-request';

const url = process.env.STRAPI_GRAPHQL_URL;
const token = process.env.STRAPI_API_TOKEN;

if (!url || !token) {
  throw new Error('GraphQL configuration missing in .env.local');
}

type NextFetchInit = RequestInit & {
  next?: { revalidate?: number | false; tags?: string[] };
  cache?: RequestCache;
};

function makeClient(fetchOptions: Omit<NextFetchInit, keyof RequestInit>) {
  return new GraphQLClient(url!, {
    headers: { Authorization: `Bearer ${token}` },
    fetch: (reqUrl: RequestInfo | URL, init?: RequestInit) =>
      fetch(reqUrl, { ...(init as NextFetchInit), ...fetchOptions }),
  });
}

export const strapiClient = makeClient({ cache: 'no-store' });

// Tag 'strapi' permet à revalidateTag('strapi') (depuis les actions admin)
// d'invalider toutes les lectures publiques après une mutation.
export const strapiClientCached = makeClient({
  next: { revalidate: 3600, tags: ['strapi'] },
});
