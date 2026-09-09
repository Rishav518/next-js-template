import { Cta } from '@/components/marketing/cta';
import { Faq } from '@/components/marketing/faq';
import { Features } from '@/components/marketing/features';
import { Hero } from '@/components/marketing/hero';
import { routes } from '@/config/routes';
import { buildMetadata } from '@/config/seo';

export const metadata = buildMetadata({ pathname: routes.home });

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <Faq />
      <Cta />
    </>
  );
}
