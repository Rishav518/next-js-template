import {
  ShieldCheck,
  Network,
  Palette,
  Search,
  FolderTree,
  Zap,
} from 'lucide-react';

const features = [
  {
    icon: FolderTree,
    title: 'App Router & Route Groups',
    description:
      'Pre-configured (auth), (dashboard), and (static) route groups so pages land in the right place from day one.',
  },
  {
    icon: ShieldCheck,
    title: 'Role-Based Auth Architecture',
    description:
      'Typed roles (ADMIN, USER, MANAGER), configuration-driven middleware, and server-side authorization patterns.',
  },
  {
    icon: Network,
    title: 'Centralized API Client',
    description:
      'A fetch-based HTTP client with automatic token injection, 401 handling, and refresh-token retry — no manual headers.',
  },
  {
    icon: Palette,
    title: 'Theme Token System',
    description:
      'All colors live as CSS variables in globals.css. Semantic tokens like bg-primary and text-foreground keep the UI consistent.',
  },
  {
    icon: Search,
    title: 'SEO Built In',
    description:
      'Metadata API helpers, robots.ts, sitemap.ts, and indexedRoutes / noIndexRoutes configuration — ready for Google.',
  },
  {
    icon: Zap,
    title: 'Zustand State Management',
    description:
      'Separate stores by responsibility with selectors and persistence. No giant global store, no unnecessary re-renders.',
  },
];

export function LandingFeatures() {
  return (
    <section
      id="features"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24"
    >
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Everything you need to start building
        </h2>
        <p className="mt-3 text-muted-foreground">
          A complete foundation — optional and non-intrusive. Use what you
          need, ignore the rest.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="group rounded-xl border border-border/60 bg-card/50 p-6 transition-all hover:border-border hover:bg-card hover:shadow-lg"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <feature.icon className="h-5 w-5" />
            </div>
            <h3 className="mb-2 text-base font-semibold">{feature.title}</h3>
            <p className="text-sm text-muted-foreground">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
