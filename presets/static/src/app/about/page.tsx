import { Container } from '@/components/layout/container';
import { routes } from '@/config/routes';
import { buildMetadata } from '@/config/seo';

export const metadata = buildMetadata({
  title: 'About',
  description: 'Who we are and why we build what we build.',
  pathname: routes.about,
});

export default function AboutPage() {
  return (
    <Container className="max-w-3xl py-16 sm:py-24">
      <h1 className="text-4xl font-semibold tracking-tight">About</h1>

      <div className="text-muted-foreground mt-8 space-y-6">
        <p>
          Replace this copy with your own. Long-form pages like this one are the
          reason a static export is a good fit: the content changes when you
          deploy, not on every request, so there is nothing to render at run
          time and nothing to keep warm.
        </p>
        <p>
          Prose reads best in a narrow column. This page constrains itself with{' '}
          <code className="text-foreground font-mono">max-w-3xl</code> rather
          than using the full page width.
        </p>

        <h2 className="text-foreground pt-4 text-2xl font-semibold tracking-tight">
          Adding another page
        </h2>
        <p>
          Create{' '}
          <code className="text-foreground font-mono">
            src/app/your-page/page.tsx
          </code>
          , export <code className="text-foreground font-mono">metadata</code>{' '}
          built by{' '}
          <code className="text-foreground font-mono">buildMetadata</code>, then
          add the path to{' '}
          <code className="text-foreground font-mono">
            src/config/routes.ts
          </code>{' '}
          so it is picked up by the sitemap.
        </p>
      </div>
    </Container>
  );
}
