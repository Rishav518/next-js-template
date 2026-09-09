export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: readonly FaqItem[] = [
  {
    question: 'Where can I host this?',
    answer:
      'Anywhere that serves files. `npm run build` writes a complete site to `out/` — upload it to Netlify, Cloudflare Pages, GitHub Pages, S3 with CloudFront, or any nginx box.',
  },
  {
    question: 'Can I add a contact form that actually sends email?',
    answer:
      'Yes, but the submission has to go somewhere other than this site, because a static export has no server. Point the form at a form service or a serverless function — the form on the contact page shows where to plug that in.',
  },
  {
    question: 'What if I later need a database or an API?',
    answer:
      'Then this is the wrong shape. Regenerate from the template with `npm run setup:fullstack`, which keeps the same components and swaps in route handlers and a data layer.',
  },
  {
    question: 'How do I add a page?',
    answer:
      'Create `src/app/your-page/page.tsx`, export `metadata` from `buildMetadata`, and add the path to `src/config/routes.ts` so it appears in the sitemap.',
  },
];
