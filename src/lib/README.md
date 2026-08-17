# Lib

This directory contains framework-agnostic utility logic that is not React-specific.

## What belongs here

- Third-party library setup (e.g., Supabase client)
- Pure utility functions that don't fit in `utils/`
- Shared business logic helpers

## What does NOT belong here

- React hooks (use `src/hooks/`)
- React components (use `src/components/`)
- API service calls (use `src/services/`)
