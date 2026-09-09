import { Faq } from '@/components/marketing/faq';
import { Pricing } from '@/components/marketing/pricing';
import { routes } from '@/config/routes';
import { buildMetadata } from '@/config/seo';

export const metadata = buildMetadata({
  title: 'Pricing',
  description: 'Simple, predictable pricing with no usage metering.',
  pathname: routes.pricing,
});

export default function PricingPage() {
  return (
    <>
      <Pricing />
      <Faq />
    </>
  );
}
