import { Check } from 'lucide-react';

const layers = [
  {
    title: 'Routing & Rendering',
    items: [
      'App Router with route groups',
      'Server Components by default',
      'Client Components only when needed',
      'error.tsx, not-found.tsx, loading.tsx',
    ],
  },
  {
    title: 'Authentication & Authorization',
    items: [
      'Typed UserRole enum (ADMIN, USER, MANAGER)',
      'Configuration-driven middleware',
      'Protected, public, and role-based routes',
      'Server-side authorization patterns',
    ],
  },
  {
    title: 'Data & Services',
    items: [
      'Centralized HTTP client (GET/POST/PUT/PATCH/DELETE)',
      'Automatic token injection via interceptor',
      '401 handling with refresh-token retry',
      'Typed service stubs for auth, users, products',
    ],
  },
  {
    title: 'Design & DX',
    items: [
      'CSS variable theme system (light + dark)',
      'Reusable shadcn/ui component library',
      'Zod + React Hook Form ready',
      'Prettier + ESLint configured',
    ],
  },
];

export function LandingArchitecture() {
  return (
    <section
      id="architecture"
      className="border-y border-border/40 bg-card/30 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            A layered, scalable architecture
          </h2>
          <p className="mt-3 text-muted-foreground">
            Each concern has a home. Add features without restructuring the
            project.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {layers.map((layer) => (
            <div
              key={layer.title}
              className="rounded-xl border border-border/60 bg-background p-6"
            >
              <h3 className="mb-4 text-base font-semibold">{layer.title}</h3>
              <ul className="space-y-3">
                {layer.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
                      <Check className="h-3 w-3" />
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
