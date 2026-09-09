export const siteConfig = {
  name: 'Acme',
  shortName: 'Acme',
  description: 'A Next.js application.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  locale: 'en_GB',
  ogImage: '/opengraph-image',
  creator: 'Your Name',
  keywords: ['Next.js', 'React', 'TypeScript'],

  links: {
    repository: 'https://example.com/your-repo',
    docs: 'https://nextjs.org/docs',
  },

  nav: [{ title: 'Home', href: '/' }],

  /**
   * Sidebar links for the signed-in area. An entry with `roles` is only
   * rendered for users who hold one of them.
   */
  appNav: [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Settings', href: '/settings' },
    { title: 'Admin', href: '/admin', roles: ['admin'] },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
export type NavItem = SiteConfig['nav'][number];
