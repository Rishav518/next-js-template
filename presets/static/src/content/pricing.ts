export interface PricingTier {
  id: string;
  name: string;
  price: number;
  cadence: string;
  description: string;
  features: readonly string[];
  featured?: boolean;
  cta: string;
}

export const pricingTiers: readonly PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 0,
    cadence: 'forever',
    description: 'Everything you need to publish your first site.',
    features: ['1 project', 'Community support', 'Deploy to any CDN'],
    cta: 'Get started',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 19,
    cadence: 'per month',
    description: 'For teams shipping regularly.',
    features: [
      'Unlimited projects',
      'Email support',
      'Custom domains',
      'Analytics',
    ],
    featured: true,
    cta: 'Start free trial',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 99,
    cadence: 'per month',
    description: 'Compliance, scale and a name to call.',
    features: [
      'Everything in Pro',
      'SSO and SAML',
      'Audit logs',
      'Dedicated support',
    ],
    cta: 'Contact sales',
  },
];
