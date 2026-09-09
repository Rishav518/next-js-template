import Link from 'next/link';
import {
  Boxes,
  FileCode2,
  Globe,
  LayoutGrid,
  Server,
  Terminal,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Container } from '@/components/layout/container';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { buildMetadata } from '@/config/seo';

export const metadata = buildMetadata({
  title: 'Choose a project shape',
  description:
    'Pick static, frontend or fullstack and the template reshapes itself to match.',
  pathname: '/',
});

const modes = [
  {
    id: 'static',
    icon: Globe,
    title: 'Static site',
    command: 'npm run setup:static',
    description:
      'Marketing sites, docs, portfolios. Prerendered to plain HTML with output: "export" and hostable on any CDN.',
    includes: [
      'Marketing pages',
      'Typed content files',
      'Contact form',
      'SEO + sitemap',
    ],
    excludes: ['No server', 'No API routes', 'No middleware'],
  },
  {
    id: 'frontend',
    icon: Boxes,
    title: 'Frontend + external API',
    command: 'npm run setup:frontend',
    description:
      'A React frontend against an API you already run elsewhere. Typed service layer, caching and auth handled client-side.',
    includes: [
      'Typed fetch client',
      'TanStack Query',
      'Zustand auth store',
      'Route middleware',
    ],
    excludes: ['No API routes', 'No database layer'],
  },
  {
    id: 'fullstack',
    icon: Server,
    title: 'Full-stack app',
    command: 'npm run setup:fullstack',
    description:
      'Frontend and backend in one deploy. Route handlers, cookie sessions and a repository layer that runs with no external service.',
    includes: [
      'Route handlers',
      'Cookie sessions (jose)',
      'Repository + adapters',
      'Server + client data access',
    ],
    excludes: ['Swap the in-memory adapter for your real database'],
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Container className="py-16 sm:py-24">
          <Badge variant="secondary" className="mb-4">
            Not set up yet
          </Badge>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            One template, three project shapes.
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl text-lg">
            Run one command and the template rewrites itself into the project
            you actually want — adding the files that shape needs and deleting
            the ones it does not.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" asChild>
              <Link href="/components">
                <LayoutGrid className="size-4" />
                View all components
              </Link>
            </Button>
            <span className="text-muted-foreground text-sm">
              Every primitive, rendered live, with its import path.
            </span>
          </div>

          <div className="bg-muted/40 mt-8 flex items-center gap-2 rounded-lg border p-3 font-mono text-sm">
            <Terminal className="text-muted-foreground size-4 shrink-0" />
            <code>npm run setup</code>
            <span className="text-muted-foreground font-sans">
              — pick a shape interactively
            </span>
          </div>
        </Container>

        <Container id="features" className="pb-16 sm:pb-24">
          <div className="grid gap-4 md:grid-cols-3">
            {modes.map((mode) => (
              <Card key={mode.id} className="flex flex-col">
                <CardHeader>
                  <mode.icon
                    className="text-muted-foreground size-5"
                    aria-hidden="true"
                  />
                  <CardTitle className="mt-2">{mode.title}</CardTitle>
                  <CardDescription>{mode.description}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto space-y-4">
                  <ul className="space-y-1 text-sm">
                    {mode.includes.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span aria-hidden="true" className="text-success">
                          +
                        </span>
                        {item}
                      </li>
                    ))}
                    {mode.excludes.map((item) => (
                      <li
                        key={item}
                        className="text-muted-foreground flex gap-2"
                      >
                        <span aria-hidden="true">–</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <code className="bg-muted block rounded-md px-2 py-1.5 font-mono text-xs">
                    {mode.command}
                  </code>
                </CardContent>
              </Card>
            ))}
          </div>

          <p className="text-muted-foreground mt-8 flex items-start gap-2 text-sm">
            <FileCode2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>
              Everything under <code className="font-mono">src/</code> right now
              is shared by all three shapes. Mode-specific files live in{' '}
              <code className="font-mono">presets/</code> until setup moves them
              into place. See <code className="font-mono">README.md</code>.
            </span>
          </p>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
