import type { LucideIcon } from 'lucide-react';
import { Gauge, Lock, Search, Smartphone } from 'lucide-react';

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

/**
 * Content lives in typed modules, not in JSX. Editing copy means editing this
 * file, and a typo in a field name is a build error.
 */
export const features: readonly Feature[] = [
  {
    title: 'Fast by default',
    description:
      'Every page is prerendered to static HTML at build time, so there is no server to wait for and nothing to cold-start.',
    icon: Gauge,
  },
  {
    title: 'Search-engine ready',
    description:
      'Canonical URLs, Open Graph tags, a generated sitemap and robots rules are wired up for every route.',
    icon: Search,
  },
  {
    title: 'Responsive and accessible',
    description:
      'Keyboard-navigable components, visible focus rings, honest landmarks and full dark-mode support.',
    icon: Smartphone,
  },
  {
    title: 'Nothing to attack',
    description:
      'No server, no database, no runtime secrets. A static bundle on a CDN has almost no surface area.',
    icon: Lock,
  },
];
