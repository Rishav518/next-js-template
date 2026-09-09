/**
 * What each project shape consists of.
 *
 * `presets` are copied over the project in order, so a later preset overwrites
 * a file from an earlier one — that is how `fullstack` replaces `_app`'s
 * middleware with a version that verifies the session it signed itself.
 *
 * `removeFiles` are shared files the shape has no use for, and
 * `removeDependencies` are packages nothing in the shape imports. Both exist so
 * that setting up leaves a project with no dead code in it.
 */
export const MODES = {
  static: {
    label: 'Static site',
    summary:
      'Prerendered to plain HTML. Marketing sites, docs, portfolios — hostable on any CDN.',
    presets: ['static'],
    removeFiles: [],
    removeDependencies: [
      '@tanstack/react-query',
      'jose',
      'server-only',
      'zustand',
    ],
    envSecrets: [],
    notes: [
      '`npm run build` writes a complete site to `out/`. Upload that folder.',
      'There is no server: no route handlers, no middleware, no `revalidate`, no `cookies()`.',
      'Security headers must be configured on your host — `headers()` in next.config.ts is inert here.',
    ],
  },

  frontend: {
    label: 'Frontend + external API',
    summary:
      'A React frontend against an API you already run elsewhere. Typed services, caching, client-side auth.',
    presets: ['_app', 'frontend'],
    removeFiles: [],
    removeDependencies: ['jose', 'server-only'],
    envSecrets: [],
    notes: [
      'Set `NEXT_PUBLIC_API_URL` in `.env.local` before starting — the app refuses to boot without it.',
      'Your API must send `Access-Control-Allow-Credentials: true` and an explicit origin for cookie auth.',
      'Middleware only checks that a session cookie exists. Your API is the real authorisation boundary.',
    ],
  },

  fullstack: {
    label: 'Full-stack app',
    summary:
      'Frontend and backend in one deploy. Route handlers, cookie sessions, and a swappable data layer.',
    presets: ['_app', 'fullstack'],
    removeFiles: [],
    removeDependencies: [],
    /** Generated into .env.local so `npm run dev` works with no manual step. */
    envSecrets: ['AUTH_SECRET'],
    notes: [
      'Sign in with `admin@example.com` / `Password123` (seeded in `src/server/db/store.ts`).',
      'Data is in memory: it resets on restart and is not shared between serverless instances.',
      'Swap in a real database by rewriting `src/server/db/*.repository.ts`. Nothing above them changes.',
    ],
  },
};

/** Scripts that only exist to run setup, and are removed once it has run. */
export const SETUP_SCRIPTS = [
  'setup',
  'setup:static',
  'setup:frontend',
  'setup:fullstack',
];

/** Deleted after a successful setup — a one-time tool should not linger. */
export const SETUP_FILES = ['scripts/setup.mjs', 'scripts/modes.mjs'];

export const PRESET_ROOT = 'presets';
