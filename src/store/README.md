# Store (Zustand)

This directory contains Zustand stores for client-side global state.

## Files

- `auth.store.ts` — authentication state (user, token, isAuthenticated, loading)
- `app.store.ts` — application UI state (theme, sidebar)
- `index.ts` — barrel exports

## When to use Zustand

Use Zustand for **client-side global state** that needs to be shared across multiple components without prop drilling:

- Auth state (current user, role, token presence)
- UI state (sidebar open/closed, theme)
- Shared ephemeral state across routes

## When NOT to use Zustand

- **Server-side state** — use Server Components and fetch data on the server.
- **URL state** — use search params (`useSearchParams`) so state is shareable and survives refresh.
- **Local component state** — use `useState` for state that only one component needs.
- **Form state** — use React Hook Form.
- **Static website data** — a static page does not need Zustand at all.

## Best practices

- Use separate stores by responsibility (auth, app, etc.) — not one giant store.
- Prefer selectors to avoid unnecessary re-renders:
  ```ts
  const user = useAuthStore((state) => state.user);
  ```
- Do not store sensitive information (raw tokens, secrets) in Zustand unless necessary for the auth flow.
