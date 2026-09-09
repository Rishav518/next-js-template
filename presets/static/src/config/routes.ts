export const routes = {
  home: '/',
  about: '/about',
  pricing: '/pricing',
  contact: '/contact',
  /** The component gallery. Delete with the showcase when you drop it. */
  components: '/components',
} as const;

export type AppRoute = (typeof routes)[keyof typeof routes];
