import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Prerender every route to plain HTML in `out/`, deployable to any static
  // host. This mode has no Node server, so route handlers, middleware,
  // `revalidate`, `cookies()` and `headers()` are unavailable by design.
  output: 'export',

  // Trailing slashes make `out/about/index.html` resolve at `/about` on hosts
  // that do not rewrite extensionless paths.
  trailingSlash: true,

  turbopack: { root: path.resolve(import.meta.dirname) },

  typescript: { ignoreBuildErrors: false },

  poweredByHeader: false,

  // Next 16 writes AGENTS.md and CLAUDE.md on `next dev` by default. This
  // project keeps a single README, so opt out.
  agentRules: false,

  images: {
    // No server means no on-demand optimisation. Ship correctly sized assets,
    // or point `loader` at an external image CDN.
    unoptimized: true,
  },

  // NOTE: `headers()` is not applied in `output: 'export'` — there is nothing
  // to serve them. Configure security headers on your CDN or host instead
  // (Netlify `_headers`, Cloudflare rules, S3 + CloudFront response policies).
};

export default nextConfig;
