# (auth) Route Group

This route group is intended for authentication-related pages.

## Intended routes

- `/login`
- `/register`
- `/forgot-password`
- `/reset-password`

## How to add a page

Create a file inside this group:

```
src/app/(auth)/login/page.tsx
```

The route will be `/login` (the group name in parentheses does not appear in the URL).

## Notes

- Auth pages should use `noIndex` metadata (they are private).
- Add the route to `noIndexRoutes` in `src/config/seo.ts`.
- Do not implement authentication logic inside page components — use `src/services/auth/auth.service.ts` and `src/store/auth.store.ts`.
