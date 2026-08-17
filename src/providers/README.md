# Providers

This directory is for React context providers that wrap the application.

## When to add a provider

Add a provider here when you need to share context across many components (e.g., theme, toast, query client).

## Usage

Wrap providers in `src/app/layout.tsx`:

```tsx
<ThemeProvider>
  <AuthProvider>
    {children}
  </AuthProvider>
</ThemeProvider>
```

Keep providers minimal — do not add providers unless the app actually needs them.
