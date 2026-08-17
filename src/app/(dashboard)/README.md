# (dashboard) Route Group

This route group is intended for authenticated, role-based application pages.

## Intended routes

- `/dashboard`
- `/profile`
- `/admin`
- `/manager`

## How to add a page

Create a file inside this group:

```
src/app/(dashboard)/dashboard/page.tsx
```

The route will be `/dashboard`.

## Notes

- Dashboard pages should use `noIndex` metadata (they are private).
- Add the route to `noIndexRoutes` in `src/config/seo.ts`.
- Protect routes via `src/middleware.ts` (see `protectedRoutes` and `roleRoutes`).
- Never trust client-side role checks alone — authorization must be validated server-side.
