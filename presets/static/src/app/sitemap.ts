import type { MetadataRoute } from 'next';
import { routes } from '@/config/routes';
import { isNoIndexRoute } from '@/config/seo';
import { siteConfig } from '@/config/site';

/**
 * `output: 'export'` has no server, so every metadata route must declare that
 * it is generated once at build time.
 */
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return Object.values(routes)
    .filter((path) => !isNoIndexRoute(path))
    .map((path) => ({
      url: new URL(path, siteConfig.url).toString(),
      lastModified,
      changeFrequency:
        path === '/' ? ('weekly' as const) : ('monthly' as const),
      priority: path === '/' ? 1 : 0.7,
    }));
}
