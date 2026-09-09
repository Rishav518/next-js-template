# Next.js Template

A Next.js 16 template that reshapes itself into the project you actually want.

Most starters force one shape on you: either a marketing site with a useless
API folder, or a full-stack app you have to gut when the backend already exists.
This one asks first. You run one command, and it adds the files your shape needs
and deletes the ones it does not — leaving a project with no dead code in it.

Built on Next.js 16 (App Router), React 19, TypeScript 6, Tailwind CSS 4 and
shadcn/ui, with **zero npm vulnerabilities**.

<!-- setup-only -->
## Choose a shape

```bash
npm install
npm run setup          # pick interactively
```

Or go straight to one:

| Command                   | Shape                     | For                                                    |
| ------------------------- | ------------------------- | ------------------------------------------------------ |
| `npm run setup:static`    | Static site               | Marketing sites, docs, portfolios. No server.          |
| `npm run setup:frontend`  | Frontend + external API   | A React app against an API you already run.            |
| `npm run setup:fullstack` | Full-stack app            | Frontend and backend in one deploy.                    |

See exactly what a shape would do before committing to it:

```bash
npm run setup:fullstack -- --dry-run
```

### What setup does

1. Copies that shape's files from `presets/` into place.
2. Deletes files and dependencies the shape has no use for.
3. Rewrites `package.json` and, for a static site, `next.config.ts`.
4. Writes `.env.local`, generating any secret the shape needs.
5. Trims this README to the shape you chose.
6. Deletes `presets/` and the setup scripts.

It is destructive on purpose, and **git is the undo button** — so it refuses to
run on a dirty working tree. Commit or stash first, or pass `--force`.

| Flag        | Effect                                        |
| ----------- | --------------------------------------------- |
| `--dry-run` | Print the plan, change nothing                |
| `--yes`     | Skip the confirmation prompt                  |
| `--install` | Run `npm install` afterwards                  |
| `--force`   | Proceed despite uncommitted changes           |

### The three shapes in detail

**Static site** — every page prerendered to HTML in `out/`, hostable on any
CDN. `output: 'export'`, so there is no server: no route handlers, no proxy, no
`cookies()`. Ships marketing pages, typed content modules and a contact form.

**Frontend + external API** — a typed `fetch` client with timeouts and
single-flight token refresh, a service layer per resource, TanStack Query for
caching, a Zustand store for the current user, and sign-in pages. Your API stays
the authorisation boundary.

**Full-stack app** — everything above plus route handlers, cookie sessions
signed with `jose`, PBKDF2 password hashing over Web Crypto, role-based guards,
and a repository layer with an in-memory adapter. It runs on `npm run dev` with
no database to install.
<!-- /setup-only -->

<!-- mode:static -->
## This project is a static site

`npm run build` prerenders every page and writes a complete site to `out/`.
Upload that folder anywhere that serves files — Netlify, Cloudflare Pages,
GitHub Pages, S3 behind CloudFront, or plain nginx.

Because `next.config.ts` sets `output: 'export'`, there is no Node server at
run time. That rules out, by design:

- route handlers (`app/api/**`) and `proxy.ts`
- `cookies()`, `headers()` and `draftMode()`
- ISR, `revalidate`, and server actions
- on-demand image optimisation (`images.unoptimized` is on — ship correctly
  sized assets, or point `images.loader` at an image CDN)
- the `headers()` block in `next.config.ts`, which is inert here — **set your
  security headers on your host instead** (Netlify `_headers`, Cloudflare
  rules, a CloudFront response-headers policy)

Every `NEXT_PUBLIC_*` value is baked in at build time, so changing one means
rebuilding, and none of them can be a secret.

### Content lives in typed modules

Copy for the marketing pages sits in `src/content/` as typed arrays, not inline
JSX. Editing text means editing one file, and a mistyped field is a build error:

```ts
// src/content/pricing.ts
export const pricingTiers: readonly PricingTier[] = [
  { id: 'pro', name: 'Pro', price: 19, /* … */ },
];
```

### The contact form

A static site cannot handle its own form submissions. `ContactForm` validates
in the browser and then POSTs to `NEXT_PUBLIC_CONTACT_ENDPOINT` — point that at
a form service or a serverless function. Leave it unset and the form tells the
visitor to email you instead.

### Adding a page

1. Create `src/app/your-page/page.tsx`.
2. Export `metadata` built with `buildMetadata({ pathname: '/your-page' })`.
3. Add the path to `src/config/routes.ts` so it appears in `sitemap.xml`.

### If you outgrow this

The moment you need a database, sessions, or an API of your own, this is the
wrong shape. Regenerate from the template with `npm run setup:fullstack`; the
components and styling carry over unchanged.
<!-- /mode:static -->

<!-- mode:frontend -->
## This project is a frontend on an external API

The UI lives here; the data and the authorisation live in an API you run
elsewhere.

### Set the API URL first

The app validates its environment at boot and **refuses to start** without one:

```bash
cp .env.example .env.local
# then set NEXT_PUBLIC_API_URL
```

For cookie-based auth across origins, your API must send
`Access-Control-Allow-Credentials: true` and an explicit
`Access-Control-Allow-Origin` — a wildcard is rejected by browsers when
credentials are involved.

### How data flows

```
component  →  src/services/*.service.ts  →  src/lib/api  →  your API
   ▲                                              │
   └──────────  TanStack Query cache  ◀───────────┘
```

Components never call `api` directly. Each resource gets a service module
holding its Zod schemas, inferred types, one function per endpoint, and its
query keys — so invalidation can never drift from fetching:

```ts
// src/services/posts.service.ts
export const postsService = {
  list: (params) => api.get<Paginated<Post>>('/posts', { query: params }),
};

export const postKeys = {
  all: ['posts'] as const,
  list: (params) => ['posts', 'list', params] as const,
};
```

`src/lib/api/client.ts` handles the parts you would otherwise rewrite per
project: base URL, JSON encoding, a 15-second timeout, one consistent
`ApiError` shape, and a **single-flight token refresh** — ten concurrent 401s
trigger one refresh call, not ten.

### Authentication

`useAuth()` is the only hook components need. It reconciles two sources: the
server session (the truth) and a Zustand cache (so a reload paints instantly
instead of flashing a signed-out state).

The token is deliberately **not** in the store. It belongs in an httpOnly
cookie your API sets, where JavaScript cannot read it and an XSS bug cannot
steal it. The store holds display data only.

### Route protection

`src/proxy.ts` redirects based on whether a session cookie is *present*. It
cannot verify one — the key that signed it lives on your API. Treat it as a
redirect optimisation, never as a security boundary. **Your API authorises every
request.**
<!-- /mode:frontend -->

<!-- mode:fullstack -->
## This project is a full-stack app

Frontend and backend in one deploy, and it runs immediately — there is no
database to install first.

```bash
npm run dev
```

Sign in with either seeded account (both are shown on the sign-in page in
development):

| Email               | Password      | Role  |
| ------------------- | ------------- | ----- |
| `admin@example.com` | `Password123` | admin |
| `user@example.com`  | `Password123` | user  |

### ⚠️ The data layer is a stand-in

Rows live in a `Map` in memory. That means data **resets on every restart** and
**is not shared between serverless instances**, so two requests can disagree.
Fine for development; wrong for production.

`src/server/db/index.ts` is the seam. The two repository files are the only code
that touches storage, so switching to a real database means rewriting them and
nothing above them:

```
src/server/db/
├── index.ts               ← the only thing the app imports
├── schema.ts              ← stored shapes
├── store.ts               ← the in-memory Map (delete this)
├── users.repository.ts    ← rewrite against your client
└── posts.repository.ts    ← rewrite against your client
```

Keep the method signatures and everything upstream keeps compiling. Prisma,
Drizzle and Supabase all fit; `index.ts` has the commands for each.

### Where the layers sit

```
proxy.ts            fast redirects — verifies the JWT, but is NOT the boundary
  ↓
app/(app)/**        server components → requireUser() → db
app/api/**          route handlers   → requireApiUser() → db
  ↓
server/db           repositories — the only code that touches storage
```

The dashboard is a **server component that reads the database directly**. No
HTTP round trip to its own API, no loading state, no client bundle for the data.
That is the reason to be full-stack, and it is worth preferring over fetching
your own endpoints from the browser.

Writes still go through `/api/posts`, because a form needs somewhere to POST.
After a successful write the client calls `router.refresh()`, so the
server-rendered list re-renders from fresh data rather than being patched in two
places.

### Authorisation

`proxy.ts` verifies the session signature and can enforce roles before a page
renders — but it does **not** run for route handlers, and a path could slip past
its matcher. So the real boundary is always a guard call:

| Function                | Use in           | On failure     |
| ----------------------- | ---------------- | -------------- |
| `getCurrentUser()`      | anywhere         | returns `null` |
| `requireUser()`         | pages            | redirects      |
| `requireRole([...])`    | pages            | redirects      |
| `requireApiUser()`      | route handlers   | throws 401     |
| `requireApiRole([...])` | route handlers   | throws 403     |

Every protected page and endpoint calls one. Reading the session is also what
opts a route out of static prerendering — a page that reads cookies cannot be
built ahead of time.

### How sessions work

A signed JWT (HS256, via `jose`) in an httpOnly, sameSite=lax cookie, `secure`
in production. httpOnly keeps it away from JavaScript so XSS cannot steal it;
sameSite stops it riding along on cross-site form posts.

The token is **signed, not encrypted** — anyone holding the cookie can read the
payload. Keep it to identifiers, and never put anything sensitive in it.

`POST /api/auth/refresh` re-issues the cookie when the current one is still
valid, so an active user stays signed in while an idle one is signed out. The
API client calls it automatically after a 401 and retries once.

### Passwords

PBKDF2-HMAC-SHA512, 210,000 iterations (OWASP's floor), over Web Crypto — so it
needs no native module and runs on Node, the edge runtime and any serverless
platform. Argon2id is stronger if you can afford a native dependency.

The stored format carries its own parameters
(`pbkdf2$sha512$<iterations>$<salt>$<hash>`), so raising the iteration count
later does not invalidate existing hashes — `needsRehash()` upgrades them
silently on next sign-in.

Login verifies against a dummy hash when the email is unknown, so a missing
account and a wrong password take the same time to answer.

### Generate a signing key

`npm run setup` already put one in `.env.local`. To rotate it — which signs
every existing session out:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
```

`AUTH_SECRET` is read in `src/server/env.ts`, which starts with
`import 'server-only'` — it is a **build error** to reach that module from a
client component, so the key cannot leak into the browser bundle.

### API reference

| Method   | Path                 | Auth       |
| -------- | -------------------- | ---------- |
| `POST`   | `/api/auth/register` | —          |
| `POST`   | `/api/auth/login`    | —          |
| `POST`   | `/api/auth/logout`   | —          |
| `POST`   | `/api/auth/refresh`  | cookie     |
| `GET`    | `/api/auth/me`       | required   |
| `GET`    | `/api/posts`         | —          |
| `POST`   | `/api/posts`         | required   |
| `GET`    | `/api/posts/:id`     | —          |
| `PATCH`  | `/api/posts/:id`     | owner/admin |
| `DELETE` | `/api/posts/:id`     | owner/admin |

Every handler is wrapped in `withRoute`, which turns thrown `HttpError`s and Zod
failures into consistent JSON and — importantly — never lets an unexpected
error's message reach the client, since stack traces and driver errors leak
schema and file paths.
<!-- /mode:fullstack -->

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill it in
npm run dev
```

Open <http://localhost:3000>.

Requires **Node 20.9+** (`.nvmrc` pins the tested version).

## Project structure

<!-- setup-only -->
### Before setup (the default state)

Two directories exist only until you choose a shape. `presets/` holds the files
each shape needs; `scripts/` holds the engine that moves them into place.

```
next-js-template/
├── presets/                  <- copied in by setup, then deleted
│   ├── _app/                   shared by frontend + fullstack
│   ├── static/
│   ├── frontend/
│   └── fullstack/
├── scripts/
│   ├── setup.mjs             <- the add/remove engine (deleted after setup)
│   ├── modes.mjs             <- what each shape consists of (deleted after setup)
│   └── prune-ui.mjs            kept - see UI components
├── src/                      <- the shared core, kept by all three shapes
│   ├── app/
│   ├── components/
│   ├── config/
│   ├── hooks/
│   ├── lib/
│   ├── providers/
│   └── types/
├── components.json             shadcn/ui CLI config
├── eslint.config.mjs
├── next.config.ts
├── postcss.config.mjs          Tailwind 4 is configured in CSS, not a JS file
├── prettier.config.mjs
├── tsconfig.json
└── README.md                   the only markdown file in the project
```

`src/` on its own is already a working app: `npm run dev` serves a page
explaining the three shapes, plus the component gallery at `/components`.

### The shared core

Every shape starts from these files, so anything here is worth learning once.

```
src/
├── app/
│   ├── globals.css           the entire Tailwind config - see Conventions
│   ├── layout.tsx            fonts, providers, skip link
│   ├── page.tsx              replaced by every shape
│   ├── error.tsx             per-route boundary; the layout stays mounted
│   ├── global-error.tsx      last resort; renders its own <html>
│   ├── not-found.tsx         404
│   ├── loading.tsx           route-level suspense fallback
│   ├── robots.ts             generated from src/config/seo.ts
│   ├── sitemap.ts            generated from src/config/routes.ts
│   ├── opengraph-image.tsx   built once, at build time
│   └── components/page.tsx   the component gallery
├── components/
│   ├── ui/                   39 shadcn/ui primitives - yours to edit
│   ├── layout/               container, site-header, site-footer, theme-toggle
│   ├── common/               empty / error / loading / page-header states
│   └── showcase/             the gallery's demos - safe to delete
├── config/
│   ├── site.ts               name, description, nav - change this first
│   ├── routes.ts             every path, in one place
│   ├── env.ts                the only file that reads process.env
│   └── seo.ts                buildMetadata() + noIndexRoutes
├── hooks/                    use-mounted, use-media-query,
│                             use-debounced-value, use-local-storage
├── lib/
│   ├── utils.ts              cn(), slugify(), absoluteUrl(), tryCatch()
│   └── format.ts             dates, currency, numbers, relative time
├── providers/                theme provider, composed in providers/index.tsx
└── types/common.ts           shared type helpers
```

### What each shape adds

Only the differences are listed - everything above is present in all three.

**`static`** replaces 8 files, adds 12, and removes 4 dependencies:

```
next.config.ts               <- replaced: output: 'export', trailingSlash
.env.example                 <- replaced
src/app/
├── layout.tsx               <- replaced: renders header/footer for every page
├── page.tsx                 <- replaced: hero, features, FAQ, CTA
├── robots.ts                <- replaced: adds dynamic = 'force-static'
├── sitemap.ts               <- replaced: adds dynamic = 'force-static'
├── opengraph-image.tsx      <- replaced: adds dynamic = 'force-static'
├── about/page.tsx
├── pricing/page.tsx
└── contact/page.tsx
src/components/marketing/    hero, features, pricing, faq, cta, contact-form
src/content/                 features.ts, pricing.ts, faq.ts - typed copy
src/config/{site,routes,env}.ts   <- replaced
```

**`frontend`** adds 26 files and removes 2 dependencies:

```
.env.example                 <- replaced: requires NEXT_PUBLIC_API_URL
src/proxy.ts                 redirects on cookie presence (Next 16's middleware)
src/app/
├── page.tsx                 <- replaced
├── (auth)/                  layout + login + register
└── (app)/                   layout + dashboard + settings + admin
src/components/
├── auth/                    login-form, register-form, user-menu
├── layout/app-shell.tsx     header + role-filtered sidebar
├── posts/posts-list.tsx     the useQuery read pattern
└── admin/admin-panel.tsx    client-side role gate
src/lib/api/                 client.ts, errors.ts - typed fetch + refresh
src/services/                auth.service.ts, posts.service.ts
src/store/                   auth.store.ts, ui.store.ts (Zustand)
src/hooks/use-auth.ts        the only auth hook components need
src/providers/query-provider.tsx   TanStack Query
src/types/auth.ts            User, UserRole, hasRole()
src/config/{site,routes,seo}.ts    <- replaced
```

**`fullstack`** adds 43 files and removes no dependencies:

```
.env.example                 <- replaced: adds AUTH_SECRET
                             (everything frontend adds, plus:)
src/app/api/
├── auth/{login,register,logout,refresh,me}/route.ts
└── posts/route.ts and posts/[id]/route.ts
src/server/
├── env.ts                   server-only secrets; unreachable from the client
├── http.ts                  withRoute(), HttpError, parseBody(), parseQuery()
├── auth/
│   ├── password.ts          PBKDF2-HMAC-SHA512 over Web Crypto
│   ├── session.ts           signed JWT in an httpOnly cookie
│   └── guard.ts             requireUser / requireRole / requireApiUser
└── db/
    ├── index.ts             the only thing the app imports - the seam
    ├── schema.ts            stored shapes
    ├── store.ts             the in-memory Map - delete when you swap it
    ├── users.repository.ts
    └── posts.repository.ts
src/proxy.ts                 <- replaced: verifies the JWT, enforces roles
src/config/env.ts            <- replaced: derives NEXT_PUBLIC_API_URL
src/app/(app)/dashboard/page.tsx   <- replaced: server component, reads db
src/app/(app)/settings/page.tsx    <- replaced: server-guarded
src/app/(app)/admin/page.tsx       <- replaced: requireRole(['admin'])
src/app/(auth)/login/page.tsx      <- replaced: shows seeded accounts in dev
src/components/posts/              create-post-form, posts-table
```

Run `npm run setup <shape> -- --dry-run` to print the exact file list for any of
them before committing to one.
<!-- /setup-only -->

<!-- mode:static -->
### File structure

```
next-js-template/
├── scripts/prune-ui.mjs        list and delete unused UI components
├── src/
│   ├── app/
│   │   ├── globals.css         the entire Tailwind config
│   │   ├── layout.tsx          fonts, providers, header + footer
│   │   ├── page.tsx            hero, features, FAQ, CTA
│   │   ├── about/page.tsx
│   │   ├── pricing/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── components/page.tsx the component gallery - safe to delete
│   │   ├── error.tsx           per-route boundary
│   │   ├── global-error.tsx    last resort; renders its own <html>
│   │   ├── not-found.tsx
│   │   ├── loading.tsx
│   │   ├── robots.ts           force-static
│   │   ├── sitemap.ts          force-static, from src/config/routes.ts
│   │   └── opengraph-image.tsx force-static
│   ├── components/
│   │   ├── ui/                 39 shadcn/ui primitives
│   │   ├── marketing/          hero, features, pricing, faq, cta, contact-form
│   │   ├── layout/             container, site-header, site-footer, theme-toggle
│   │   ├── common/             empty / error / loading / page-header
│   │   └── showcase/           the gallery's demos - safe to delete
│   ├── content/                features.ts, pricing.ts, faq.ts - typed copy
│   ├── config/                 site, routes, env, seo
│   ├── hooks/                  4 dependency-free hooks
│   ├── lib/                    utils.ts, format.ts
│   ├── providers/              theme provider
│   └── types/common.ts
├── next.config.ts              output: 'export' - no server
└── README.md
```

There is no `proxy.ts`, no `app/api/` and no `src/server/` - a static export
cannot run any of them.
<!-- /mode:static -->

<!-- mode:frontend -->
### File structure

```
next-js-template/
├── scripts/prune-ui.mjs        list and delete unused UI components
├── src/
│   ├── app/
│   │   ├── globals.css         the entire Tailwind config
│   │   ├── layout.tsx          fonts, providers, skip link
│   │   ├── page.tsx            public landing page
│   │   ├── (auth)/             layout + login + register
│   │   ├── (app)/              layout + dashboard + settings + admin
│   │   ├── components/page.tsx the component gallery - safe to delete
│   │   ├── error.tsx           per-route boundary
│   │   ├── global-error.tsx    last resort; renders its own <html>
│   │   ├── not-found.tsx
│   │   ├── loading.tsx
│   │   ├── robots.ts
│   │   ├── sitemap.ts
│   │   └── opengraph-image.tsx
│   ├── components/
│   │   ├── ui/                 39 shadcn/ui primitives
│   │   ├── auth/               login-form, register-form, user-menu
│   │   ├── posts/posts-list    the useQuery read pattern
│   │   ├── admin/admin-panel   client-side role gate
│   │   ├── layout/             app-shell, container, header, footer, theme-toggle
│   │   ├── common/             empty / error / loading / page-header
│   │   └── showcase/           the gallery's demos - safe to delete
│   ├── lib/
│   │   ├── api/                client.ts, errors.ts - typed fetch, timeout,
│   │   │                       single-flight refresh
│   │   ├── utils.ts
│   │   └── format.ts
│   ├── services/               auth.service.ts, posts.service.ts + query keys
│   ├── store/                  auth.store.ts, ui.store.ts (Zustand)
│   ├── hooks/                  use-auth + 4 dependency-free hooks
│   ├── config/                 site, routes, env, seo
│   ├── providers/              theme + TanStack Query
│   ├── types/                  auth.ts, common.ts
│   └── proxy.ts                cookie-presence redirects (Next 16's middleware)
├── next.config.ts
└── README.md
```

There is no `app/api/` and no `src/server/` - the API lives elsewhere.
<!-- /mode:frontend -->

<!-- mode:fullstack -->
### File structure

```
next-js-template/
├── scripts/prune-ui.mjs        list and delete unused UI components
├── src/
│   ├── app/
│   │   ├── globals.css         the entire Tailwind config
│   │   ├── layout.tsx          fonts, providers, skip link
│   │   ├── page.tsx            public landing page
│   │   ├── (auth)/             layout + login + register
│   │   ├── (app)/              layout + dashboard + settings + admin
│   │   ├── api/
│   │   │   ├── auth/{login,register,logout,refresh,me}/route.ts
│   │   │   └── posts/route.ts and posts/[id]/route.ts
│   │   ├── components/page.tsx the component gallery - safe to delete
│   │   ├── error.tsx           per-route boundary
│   │   ├── global-error.tsx    last resort; renders its own <html>
│   │   ├── not-found.tsx
│   │   ├── loading.tsx
│   │   ├── robots.ts
│   │   ├── sitemap.ts
│   │   └── opengraph-image.tsx
│   ├── server/                 never reaches the browser
│   │   ├── env.ts              server-only secrets (AUTH_SECRET)
│   │   ├── http.ts             withRoute, HttpError, parseBody, parseQuery
│   │   ├── auth/
│   │   │   ├── password.ts     PBKDF2-HMAC-SHA512 over Web Crypto
│   │   │   ├── session.ts      signed JWT in an httpOnly cookie
│   │   │   └── guard.ts        requireUser / requireRole / requireApiUser
│   │   └── db/
│   │       ├── index.ts        the seam - the only thing the app imports
│   │       ├── schema.ts       stored shapes
│   │       ├── store.ts        the in-memory Map - delete when you swap it
│   │       ├── users.repository.ts
│   │       └── posts.repository.ts
│   ├── components/
│   │   ├── ui/                 39 shadcn/ui primitives
│   │   ├── auth/               login-form, register-form, user-menu
│   │   ├── posts/              create-post-form, posts-table
│   │   ├── layout/             app-shell, container, header, footer, theme-toggle
│   │   ├── common/             empty / error / loading / page-header
│   │   └── showcase/           the gallery's demos - safe to delete
│   ├── lib/
│   │   ├── api/                typed fetch client, used by client components
│   │   ├── utils.ts
│   │   └── format.ts
│   ├── services/               auth.service.ts, posts.service.ts + query keys
│   ├── store/                  auth.store.ts, ui.store.ts (Zustand)
│   ├── hooks/                  use-auth + 4 dependency-free hooks
│   ├── config/                 site, routes, env, seo
│   ├── providers/              theme + TanStack Query
│   ├── types/                  auth.ts, common.ts
│   └── proxy.ts                verifies the JWT, enforces roles
├── next.config.ts
└── README.md
```

The rule that keeps this navigable: **anything under `src/server/` is
unreachable from a client component**, and `src/server/db/index.ts` is the only
door to storage.
<!-- /mode:fullstack -->

## Conventions

These are the decisions worth keeping.

**Configuration lives in `src/config/`.** `site.ts` names the project,
`routes.ts` holds every path, `seo.ts` builds metadata, `env.ts` validates the
environment. Start there rather than grepping for strings.

**No route strings in components.** Import from `routes` so a rename is a single
edit and a typo is a type error.

**`env.ts` is the only place `process.env` is read.** It parses with Zod and
throws at boot on anything missing or malformed — a clear failure at startup
beats `undefined` surfacing three layers deep in production.

**Metadata comes from `buildMetadata()`.** Canonical URLs, Open Graph tags,
Twitter cards and robots directives stay consistent because every page builds
them the same way.

**Tailwind 4 is configured in CSS.** There is no `tailwind.config.ts`. Design
tokens are `oklch` variables in `src/app/globals.css`, mapped to utility
namespaces in the `@theme inline` block, so `bg-background` and
`text-muted-foreground` resolve to them and dark mode is a variable swap.

**Errors have three layers.** `error.tsx` catches a route and keeps the layout;
`global-error.tsx` catches the layout itself and so renders its own `<html>`;
`not-found.tsx` handles 404s.

**`<body>` carries `suppressHydrationWarning`.** Browser extensions — password
managers, colour pickers, Grammarly — inject attributes onto `<body>` before
React hydrates, which reports a mismatch the app cannot fix. The attribute is
not inherited from `<html>`, so `<body>` needs its own, and it only silences
that one element's attributes, not its children. If you see a hydration warning
about a real component, this is not hiding it.

## Scripts

| Script                 | What it does                                        |
| ---------------------- | --------------------------------------------------- |
| `npm run dev`          | Development server                                  |
| `npm run build`        | Production build                                    |
| `npm start`            | Serve the production build                          |
| `npm run typecheck`    | `tsc --noEmit`                                      |
| `npm run lint`         | ESLint                                              |
| `npm run lint:fix`     | ESLint, fixing what it can                          |
| `npm run format`       | Prettier, writing changes                           |
| `npm run format:check` | Prettier, checking only                             |
| `npm run check`        | Typecheck, lint and format check — run before a PR  |
| `npm run audit`        | `npm audit`, failing on any severity                |
| `npm run prune:ui`     | List unused UI components (`-- --yes` deletes them) |

While the dev server is running, `/components` renders every UI component
with its import path. See [UI components](#ui-components).

## UI components

### See them all: `/components`

Run `npm run dev` and open **<http://localhost:3000/components>**, or press
*View all components* on the home page.

The gallery renders all 39 primitives plus the four shared page states, and next
to each one it prints the exact import line to copy:

```tsx
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
```

Those lines are generated from the same values the demo beside them was built
from, so the path you copy is the path that just rendered. The route is in
`noIndexRoutes`, so it never reaches `sitemap.xml` or a search engine.

It is made of two directories, and nothing else imports them:

```
src/app/components/page.tsx     the page
src/components/showcase/        the demos
```

Delete both when you no longer want it, and drop `components` from
`src/config/routes.ts` and the footer link in
`src/components/layout/site-footer.tsx`.

### Editing and adding

`src/components/ui/` holds shadcn/ui primitives. They are **your** files, not a
dependency — edit them freely.

Add more at any time:

```bash
npx shadcn@latest add data-table
```

The template deliberately ships only components whose dependencies come from
`radix-ui`, which is a single package. Charts, carousels, date pickers, command
palettes and drawers each need their own library, so they are left out — adding
one pulls in exactly what it needs, when you need it.

### Removing what you never used

```bash
npm run prune:ui             # list unused
npm run prune:ui -- --yes    # delete them
```

While the gallery exists it imports everything, so nothing can look unused —
`prune:ui` says so and stops rather than giving you a misleading answer. To
clear both out at once:

```bash
npm run prune:ui -- --drop-showcase --yes
```

It resolves imports by reading source text, so a component reached only through
a computed path would look unused. Read the list before deleting — and `git`
will forgive you if you disagree afterwards.

## Stack

| Package        | Version | Why                                             |
| -------------- | ------- | ----------------------------------------------- |
| Next.js        | 16.3    | App Router, Turbopack                           |
| React          | 19.2    | Server components                               |
| TypeScript     | 6.0     | Newest release `typescript-eslint` supports     |
| Tailwind CSS   | 4.3     | CSS-first config, no JS config file             |
| radix-ui       | 1.6     | One package instead of 25 separate ones         |
| Zod            | 4.5     | Runtime validation for env, forms and payloads  |
| ESLint         | 10.10   | Flat config                                     |

Versions are pinned exactly, and `package-lock.json` is committed, so an install
today matches an install next month.

<!-- mode:frontend -->
Also: TanStack Query 5 for server-state caching, Zustand 5 for client state.
<!-- /mode:frontend -->

<!-- mode:fullstack -->
Also: TanStack Query 5 for server-state caching, Zustand 5 for client state,
`jose` 6 for JWT signing.
<!-- /mode:fullstack -->

### Keeping it clean

```bash
npm audit          # currently 0 vulnerabilities
npm outdated       # what has moved on
```

Two constraints to know before you upgrade:

- **TypeScript stays on 6.x.** `typescript-eslint` declares
  `typescript <6.1.0`, and TypeScript 7 makes it throw outright. The build works
  on 7; linting does not.
- **`eslint.config.mjs` pins the React version** in `settings`.
  `eslint-plugin-react` autodetects it by calling an API ESLint 10 removed, so
  letting it probe throws. Bump the pin when you upgrade React.

## Deployment

Set `NEXT_PUBLIC_SITE_URL` to the real origin — canonical URLs, `sitemap.xml`
and Open Graph tags all derive from it, and a wrong value quietly breaks SEO.

<!-- mode:static -->
`npm run build` writes `out/`. Upload it, or point your host at it:

| Host               | Build command    | Publish directory |
| ------------------ | ---------------- | ----------------- |
| Netlify            | `npm run build`  | `out`             |
| Cloudflare Pages   | `npm run build`  | `out`             |
| GitHub Pages       | `npm run build`  | `out`             |
| S3 + CloudFront    | `npm run build`  | sync `out/`       |

Remember to set security headers on the host — `next.config.ts` cannot serve
them here.
<!-- /mode:static -->

<!-- mode:frontend -->
Any Node host works: Vercel, Netlify, Cloudflare, Fly, a container. Set
`NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_API_URL` in the host's environment, and
make sure your API's CORS allows the deployed origin with credentials.
<!-- /mode:frontend -->

<!-- mode:fullstack -->
Any Node host works: Vercel, Netlify, Cloudflare, Fly, a container.

Before the first production deploy:

- [ ] Set `AUTH_SECRET` to a fresh 32-byte value in the host's environment —
      never reuse the development one
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real origin
- [ ] Replace the in-memory adapter in `src/server/db/` with a real database
- [ ] Remove the seeded accounts and the credentials panel on the sign-in page
- [ ] Add rate limiting to `/api/auth/login` and `/api/auth/register`
- [ ] Point `console.error` in `withRoute` and `error.tsx` at a real reporter
<!-- /mode:fullstack -->

## Licence

MIT. Use it for anything.
