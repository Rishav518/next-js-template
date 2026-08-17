import { buildMetadata } from '@/config/seo-metadata';
import { LandingHero } from '@/components/landing/landing-hero';
import { LandingFeatures } from '@/components/landing/landing-features';
import { LandingArchitecture } from '@/components/landing/landing-architecture';
import { LandingCTA } from '@/components/landing/landing-cta';
import { LandingFooter } from '@/components/landing/landing-footer';
import { LandingNav } from '@/components/landing/landing-nav';

export const metadata = buildMetadata({
  title: 'Next.js Starter — Production-Ready Architecture',
  description:
    'A clean, scalable Next.js starter template with App Router, TypeScript, Zustand, role-based auth architecture, centralized API services, and a reusable UI component library.',
  keywords: [
    'Next.js',
    'TypeScript',
    'App Router',
    'Zustand',
    'Tailwind CSS',
    'starter template',
    'architecture',
  ],
  pathname: '/',
});

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 via-background to-background"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-radial from-primary/10 via-transparent to-transparent blur-3xl"
        aria-hidden="true"
      />
      <LandingNav />
      <main>
        <LandingHero />
        <LandingFeatures />
        <LandingArchitecture />
        <LandingCTA />
      </main>
      <LandingFooter />
    </div>
  );
}
