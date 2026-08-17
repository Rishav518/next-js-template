# Next.js Starter — Production-Ready Architecture

A clean, scalable, production-ready Next.js starter **architecture template**. It provides a strong foundation for building a static website, a role-based authenticated application, a dashboard/admin app, an SEO-focused public site, or an app connected to one or more external backends — **without having to remove demo code first**.

The default project intentionally contains no business pages, no demo dashboard, no login screen, and no sample data. The root URL shows a landing page that documents the architecture. Everything else is ready for you to build.

---

## Getting Started

```bash
npm install
npm run dev
```

Production:

```bash
npm run build
npm start
```

Other commands:

```bash
npm run lint        # ESLint
npm run typecheck   # TypeScript strict check
npm run format      # Prettier write
npm run format:check # Prettier check
```

---

## Technology Stack

- **Next.js** (App Router) with **TypeScript** (strict)
- **React** — Server Components by default, Client Components only when needed
- **Tailwind CSS** with a centralized CSS-variable theme system
- **Zustand** for client-side global state
- **Zod** + **React Hook Form** ready for validation and forms
- **ESLint** + **Prettier** for code quality
- Import alias: `@/*` → `src/*`

---

## Folder Structure

```
project-root/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx          # Landing page
│   │   ├── globals.css       # Centralized theme variables
│   │   ├── robots.ts          # robots.txt (aligned with SEO config)
│   │   ├── sitemap.ts         # Only indexed routes
│   │   ├── loading.tsx        # Route-level loading UI
│   │   ├── not-found.tsx      # 404 page
│   │   ├── global-error.tsx   # Global error boundary
│   │   ├── (auth)/            # /login, /register, /forgot-password...
│   │   ├── (dashboard)/       # /dashboard, /admin, /manager, /profile...
│   │   └── (static)/          # /about, /contact, /services...
│   │
│   ├── components/
│   │   ├── ui/                # Reusable primitives (button, input, card...)
│   │   ├── common/            # Loading, EmptyState, ErrorState
│   │   ├── landing/           # Landing page sections
│   │   └── layout/            # Header, Footer, Sidebar (add as needed)
│   │
│   ├── services/
│   │   ├── api/
│   │   │   ├── client.ts       # Centralized HTTP client
│   │   │   ├── interceptor.ts  # Token injection, 401, refresh
│   │   │   └── types.ts        # API types + ApiClientError
│   │   ├── auth/              # auth.service.ts
│   │   ├── users/             # users.service.ts
│   │   └── products/          # products.service.ts
│   │
│   ├── store/
│   │   ├── auth.store.ts      # user, token, isAuthenticated, loading
│   │   ├── app.store.ts       # theme, sidebar
│   │   └── index.ts           # barrel exports
│   │
│   ├── hooks/                  # Custom React hooks
│   ├── lib/                    # Framework-agnostic utilities (cn, etc.)
│   ├── utils/                  # General-purpose helpers
│   ├── types/
│   │   ├── api.ts             # ApiResponse<T>, ApiError, PaginatedResponse<T>
│   │   ├── auth.ts            # UserRole enum, role helpers
│   │   └── common.ts          # Nullable, Maybe, SelectOption...
│   │
│   ├── constants/              # App-wide constants
│   ├── config/
│   │   ├── env.ts             # Centralized env access + validation
│   │   ├── routes.ts          # Named route constants
│   │   ├── seo.ts             # indexedRoutes, noIndexRoutes
│   │   ├── seo-metadata.ts    # buildMetadata() helper
│   │   └── middleware.ts     # Route protection configuration
│   │
│   ├── providers/              # React context providers
│   └── middleware.ts           # Next.js middleware (auth + roles)
│
├── .env.example
├── prettier.config.json
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

---

## Static Website Development

> If you only need a static website, you do **not** need to implement authentication, Zustand, API services, or role-based access control.

Create public pages in the `(static)` route group:

```
src/app/(static)/about/page.tsx
```

The route will be `/about`. Static pages work independently — no auth or store required.

---

## Role-Based Authentication

### Roles

Roles are defined in `src/types/auth.ts`:

```ts
export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER',
  MANAGER = 'MANAGER',
}
```

### Where things live

| Concern              | Location                          |
| -------------------- | --------------------------------- |
| Auth state (client)  | `src/store/auth.store.ts`         |
| Auth API calls       | `src/services/auth/auth.service.ts` |
| Route protection     | `src/middleware.ts`               |
| Route config         | `src/config/middleware.ts`         |
| Role types + helpers | `src/types/auth.ts`               |

### How protected routes work

Configure routes in `src/config/middleware.ts`:

```ts
export const publicRoutes = ['/', '/about', '/contact'];
export const authRoutes = ['/login', '/register'];
export const protectedRoutes = ['/dashboard', '/profile'];
export const roleRoutes = {
  '/admin': [UserRole.ADMIN],
  '/manager': [UserRole.MANAGER, UserRole.ADMIN],
};
```

The middleware checks cookies for `auth-token` and `auth-role`, redirecting unauthenticated users to `/login` and unauthorized users to `/dashboard`.

### Important

Never trust client-side role checks alone. Authorization must be validated server-side/backend-side.

---

## API Services

All HTTP requests go through the centralized client in `src/services/api/client.ts`.

### Adding a new service

```ts
// src/services/orders/orders.service.ts
import { apiClient } from '@/services/api/client';
import type { ApiResponse } from '@/types/api';

export const ordersService = {
  getAll: () => apiClient.get<ApiResponse<Order[]>>('/orders'),
  create: (data: CreateOrderDto) => apiClient.post<ApiResponse<Order>>('/orders', data),
};
```

### Rules

- Never use `fetch` directly in components — use `apiClient`.
- Never manually add `Authorization` headers — the interceptor does this.
- Never hardcode backend URLs — they come from `NEXT_PUBLIC_API_URL`.

---

## Interceptor

`src/services/api/interceptor.ts` handles:

1. **Token injection** — reads the token from the auth store and adds `Authorization: Bearer <token>` automatically.
2. **401 handling** — on a 401 response, attempts a token refresh.
3. **Refresh token flow** — calls `/auth/refresh`, stores the new token, and retries the original request.
4. **Loop prevention** — uses an `isRetry` flag so a refreshed request is never refreshed again.
5. **No token logging** — tokens are never logged.

Service developers never need to manually add tokens to requests.

---

## Zustand

### When to use Zustand

- Client-side global state shared across multiple components (auth state, UI state).
- When prop drilling becomes unwieldy.

### When NOT to use Zustand

- Server-side state — use Server Components.
- URL state — use `useSearchParams`.
- Local component state — use `useState`.
- Form state — use React Hook Form.
- Static website data — not needed at all.

### Best practices

- Separate stores by responsibility.
- Use selectors: `const user = useAuthStore((s) => s.user);`
- Do not store sensitive data unnecessarily.

---

## UI Components

Reusable primitives live in `src/components/ui/` (button, input, card, dialog, table, etc.).

Composite state components live in `src/components/common/` (`Loading`, `EmptyState`, `ErrorState`).

### Adding variants

Use `class-variance-authority` (already configured). See `button.tsx` for an example pattern.

### Rules

- Reuse existing components before creating new ones.
- All components use semantic theme tokens — never hardcoded colors.

---

## Theme

All theme colors are defined as CSS variables in `src/app/globals.css`:

```css
:root {
  --primary: 0 0% 9%;
  --primary-foreground: 0 0% 98%;
  --background: 0 0% 100%;
  --foreground: 0 0% 3.9%;
  --success: 142 71% 45%;
  --warning: 38 92% 50%;
  --destructive: 0 84.2% 60.2%;
  --info: 199 89% 48%;
  /* ... */
}
```

Dark mode variables are defined under `.dark`.

**Coding agents must not introduce random hardcoded colors when semantic theme variables already exist.** Use `bg-primary`, `text-foreground`, `border-border`, etc.

---

## SEO & Google Indexing

### Configuration

`src/config/seo.ts` controls which routes are indexed:

```ts
export const seoConfig = {
  indexedRoutes: ['/', '/about', '/contact', '/services'],
  noIndexRoutes: ['/login', '/register', '/dashboard', '/admin', '/profile'],
};
```

### Metadata

Use the `buildMetadata()` helper in `src/config/seo-metadata.ts`:

```ts
import { buildMetadata } from '@/config/seo-metadata';

export const metadata = buildMetadata({
  title: 'About Us',
  pathname: '/about',
});
```

It automatically sets `robots.index` / `robots.follow` based on whether the route is in `indexedRoutes` or `noIndexRoutes`.

### robots.txt

`src/app/robots.ts` generates robots.txt, disallowing `noIndexRoutes` from crawling.

### Sitemap

`src/app/sitemap.ts` includes only `indexedRoutes`. Private routes are never in the sitemap.

### noindex vs robots.txt

**robots.txt** controls crawling (whether a bot visits the page). **noindex** controls indexing (whether a page appears in search results). They are not the same. For pages that must not appear in search results, use `noindex` metadata — do not rely on robots.txt alone.

---

## Environment Variables

`.env.example`:

```env
NEXT_PUBLIC_API_URL=
NEXT_PUBLIC_APP_URL=
```

- `NEXT_PUBLIC_*` variables are exposed to the browser.
- Private secrets must **never** use the `NEXT_PUBLIC_` prefix.
- Access env vars via `src/config/env.ts`.

---

## Instructions for Coding Agents

### Before creating a page

Determine whether it is:
- **Public/static** → place in `(static)/`, add to `indexedRoutes`.
- **Authenticated** → place in `(dashboard)/`, add to `protectedRoutes` and `noIndexRoutes`.
- **Role-based** → place in `(dashboard)/`, add to `roleRoutes` and `noIndexRoutes`.
- **Auth page** → place in `(auth)/`, add to `authRoutes` and `noIndexRoutes`.

### For static websites

Do not introduce authentication, Zustand, or API services unless required.

### For authentication

Do not implement auth inside page components. Use the established `middleware`, `store`, `services`, `types`, and `config` architecture.

### For API calls

Never call external APIs directly from UI components. Use `src/services/`.

### For tokens

Never manually add tokens to requests. Use the centralized interceptor.

### For styling

Always use existing theme variables. Do not introduce arbitrary colors.

### For UI

Reuse existing components from `src/components/ui/` before creating new ones.

### For SEO

Before creating a public page, determine whether it should be indexed. Update `src/config/seo.ts` accordingly. Do not add every route to the sitemap.

### For security

- Never trust client-side role information for authorization.
- Never expose secrets to the browser.
- Never log tokens.
- Never put server-only secrets into `NEXT_PUBLIC_*`.
- Validate external input (use Zod).
- Handle 401 and 403 consistently.

### For Next.js

- Prefer Server Components.
- Only use `"use client"` when necessary (interactivity, browser APIs, client state).
- Do not convert entire route trees to Client Components.

### For existing architecture

Before adding a new library, check whether the current architecture already provides the functionality. Avoid unnecessary dependencies. Do not rewrite or restructure without a clear reason.
