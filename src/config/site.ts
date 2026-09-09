/**
 * Single source of truth for anything that names or describes this project.
 * Change these values first — SEO metadata, headers and footers all read them.
 */
export const siteConfig = {
  name: 'Next.js Template',
  shortName: 'Template',
  description:
    'One Next.js template, three project shapes: a static site, a frontend on an external API, or a full-stack app.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  locale: 'en_GB',
  ogImage: '/opengraph-image',
  creator: 'Your Name',
  keywords: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'template'],

  links: {
    repository: 'https://example.com/your-repo',
    docs: 'https://nextjs.org/docs',
  },

  /** Primary navigation, rendered by `SiteHeader`. */
  nav: [
    { title: 'Home', href: '/' },
    { title: 'Features', href: '/#features' },
    { title: 'Docs', href: 'https://nextjs.org/docs', external: true },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
export type NavItem = SiteConfig['nav'][number];
