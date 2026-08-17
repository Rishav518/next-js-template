# Components

Reusable React components live here.

## Structure

```
components/
├── ui/       # Generic, reusable UI primitives (button, input, card, etc.)
├── common/   # Shared composite components (EmptyState, ErrorState, Loading, etc.)
├── layout/   # Layout components (Header, Footer, Sidebar, Shell)
└── README.md
```

## Rules

- Reuse existing components from `ui/` before creating a new component.
- Business-specific components belong closer to where they are used (e.g., in a feature folder), not here.
- All components must use the centralized theme tokens (`bg-primary`, `text-foreground`, etc.) — never hardcoded colors.
