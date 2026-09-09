/**
 * Every path in the app, in one place. Import these instead of writing string
 * literals so a route rename is a single edit.
 */
export const routes = {
  home: '/',
  about: '/about',
  pricing: '/pricing',
  contact: '/contact',
  /** The component gallery. Delete with the showcase when you drop it. */
  components: '/components',
} as const;

export type AppRoute = (typeof routes)[keyof typeof routes];
