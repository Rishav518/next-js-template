import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Container } from '@/components/layout/container';
import { DemosActions } from '@/components/showcase/demos-actions';
import { DemosDisplay } from '@/components/showcase/demos-display';
import { DemosFeedback } from '@/components/showcase/demos-feedback';
import { DemosForms } from '@/components/showcase/demos-forms';
import { DemosNavigation } from '@/components/showcase/demos-navigation';
import { DemosOverlays } from '@/components/showcase/demos-overlays';
import { buildMetadata } from '@/config/seo';

export const metadata = buildMetadata({
  title: 'Components',
  description:
    'Every UI component in this template, rendered live, with the exact import line for each.',
  pathname: '/components',
});

const sections = [
  { id: 'actions', label: 'Actions' },
  { id: 'forms', label: 'Form controls' },
  { id: 'display', label: 'Display' },
  { id: 'overlays', label: 'Overlays' },
  { id: 'navigation', label: 'Navigation' },
  { id: 'feedback', label: 'Feedback & states' },
];

/**
 * The component gallery.
 *
 * Every entry shows a live component next to the exact import line it was
 * built from, so the path you copy is the path that renders. Delete this route
 * and `src/components/showcase/` once you no longer need it — see the README.
 */
export default function ComponentsPage() {
  return (
    <Container className="max-w-5xl py-12">
      <Button variant="ghost" size="sm" className="mb-6 -ml-2" asChild>
        <Link href="/">
          <ArrowLeft className="size-4" />
          Back to home
        </Link>
      </Button>

      <header className="space-y-3 border-b pb-8">
        <h1 className="text-4xl font-semibold tracking-tight">Components</h1>
        <p className="text-muted-foreground max-w-2xl text-lg">
          Every component in this template, rendered live. Each card shows the
          file it lives in and the exact import line to copy.
        </p>
        <p className="text-muted-foreground max-w-2xl text-sm">
          These are your files, not a dependency — edit anything under{' '}
          <code className="font-mono">src/components/ui/</code> freely. Add more
          with{' '}
          <code className="font-mono">npx shadcn@latest add &lt;name&gt;</code>.
        </p>
      </header>

      {/* Deliberately not sticky: some modes give the layout its own sticky
          header, and a second sticky bar would slide underneath it. */}
      <nav aria-label="Sections" className="mb-12 border-b py-3">
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="text-muted-foreground hover:text-foreground underline-offset-4 hover:underline"
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="space-y-16">
        <DemosActions />
        <DemosForms />
        <DemosDisplay />
        <DemosOverlays />
        <DemosNavigation />
        <DemosFeedback />
      </div>
    </Container>
  );
}
