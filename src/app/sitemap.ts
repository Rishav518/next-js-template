import type { MetadataRoute } from 'next';
import { routes } from '@/config/routes';
import { isNoIndexRoute } from '@/config/seo';
import { siteConfig } from '@/config/site';

/**
 * Static routes are listed from `routes`. For dynamic pages, `await` your data
 * source here and concatenate the entries.
 */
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
