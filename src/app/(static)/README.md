# (static) Route Group

This route group is intended for public, SEO-friendly static pages.

## Intended routes

- `/about`
- `/contact`
- `/privacy-policy`
- `/terms`
- `/services`

## How to add a page

Create a file inside this group:

```
src/app/(static)/about/page.tsx
```

The route will be `/about`.

## Notes

- Static pages should be indexable by search engines.
- Add the route to `indexedRoutes` in `src/config/seo.ts` so it appears in the sitemap.
- Static pages do not require authentication, Zustand, or API services — they work independently.
