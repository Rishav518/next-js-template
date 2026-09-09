import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Pin the workspace root so the bundler never walks up past this project
  // looking for a lockfile.
  turbopack: { root: path.resolve(import.meta.dirname) },

  // Fail the build on type errors. A template should never ship broken.
  typescript: { ignoreBuildErrors: false },

  // Do not leak the bundler/runtime version in response headers.
  poweredByHeader: false,

  // Next 16 writes AGENTS.md and CLAUDE.md on `next dev` by default. This
  // project keeps a single README, so opt out.
  agentRules: false,

  images: {
    // Add the hostnames you load remote images from.
    remotePatterns: [],
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ];
  },
};

export default nextConfig;
