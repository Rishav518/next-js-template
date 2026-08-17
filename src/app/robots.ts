import type { MetadataRoute } from 'next';
import { seoConfig } from '@/config/seo';

export default function robots(): MetadataRoute.Robots {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';

  const disallowedPaths = seoConfig.noIndexRoutes.map((route) =>
    route.endsWith('/') ? route : `${route}/`
  );

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: disallowedPaths,
      },
    ],
    sitemap: `${appUrl}/sitemap.xml`,
  };
}
