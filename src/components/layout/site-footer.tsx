import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { Container } from '@/components/layout/container';

export function SiteFooter() {
  return (
    <footer className="border-t py-8">
      <Container className="text-muted-foreground flex flex-col items-center justify-between gap-4 text-sm sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
          reserved.
        </p>
        <nav className="flex items-center gap-4" aria-label="Footer">
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>
          <Link href="/components" className="hover:text-foreground">
            Components
          </Link>
          <a
            href={siteConfig.links.docs}
            target="_blank"
            rel="noreferrer noopener"
            className="hover:text-foreground"
          >
            Docs
          </a>
        </nav>
      </Container>
    </footer>
  );
}
