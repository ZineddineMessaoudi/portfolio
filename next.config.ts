import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'strapim2.beve.dev' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  // Le cache client-side est géré par Zustand (src/store/projectsStore.ts),
  // pas par le Router Cache de Next. → staleTimes laissé au défaut (0 dynamique).
};

export default nextConfig;
