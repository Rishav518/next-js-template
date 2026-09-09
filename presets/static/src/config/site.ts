export const siteConfig = {
  name: 'Acme',
  shortName: 'Acme',
  description:
    'A fast, accessible static site built with Next.js — prerendered to plain HTML and served from a CDN.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  locale: 'en_GB',
  ogImage: '/opengraph-image',
  creator: 'Your Name',
  keywords: ['Next.js', 'static site', 'Tailwind CSS'],

  links: {
    repository: 'https://example.com/your-repo',
    docs: 'https://nextjs.org/docs',
  },

  nav: [
    { title: 'About', href: '/about' },
    { title: 'Pricing', href: '/pricing' },
    { title: 'Contact', href: '/contact' },
  ],

  contactEmail: 'hello@example.com',
} as const;

export type SiteConfig = typeof siteConfig;
export type NavItem = SiteConfig['nav'][number];
