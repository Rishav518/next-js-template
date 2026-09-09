import { Container } from '@/components/layout/container';
import { ContactForm } from '@/components/marketing/contact-form';
import { routes } from '@/config/routes';
import { buildMetadata } from '@/config/seo';
import { siteConfig } from '@/config/site';

export const metadata = buildMetadata({
  title: 'Contact',
  description: 'Get in touch with the team.',
  pathname: routes.contact,
});

export default function ContactPage() {
  return (
    <Container className="max-w-xl py-16 sm:py-24">
      <h1 className="text-4xl font-semibold tracking-tight">Contact</h1>
      <p className="text-muted-foreground mt-4">
        Send us a message, or email{' '}
        <a
          href={`mailto:${siteConfig.contactEmail}`}
          className="text-foreground font-medium underline underline-offset-4"
        >
          {siteConfig.contactEmail}
        </a>
        .
      </p>

      <div className="mt-10">
        <ContactForm />
      </div>
    </Container>
  );
}
