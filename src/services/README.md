# Services

This directory contains the centralized service layer for communicating with external backends.

## Structure

```
services/
├── api/
│   ├── client.ts       # Centralized HTTP client (GET/POST/PUT/PATCH/DELETE)
│   ├── interceptor.ts  # Token injection, 401 handling, refresh token flow
│   └── types.ts        # Shared API types and error classes
│
├── auth/
│   └── auth.service.ts
│
├── users/
│   └── users.service.ts
│
└── products/
    └── products.service.ts
```

## How to add a new backend service

1. Create a folder under `src/services/` for the domain (e.g., `src/services/orders/`).
2. Create a service file (e.g., `orders.service.ts`).
3. Use `apiClient` from `@/services/api/client` for all requests — never `fetch` directly.

```ts
import { apiClient } from '@/services/api/client';
import type { ApiResponse } from '@/types/api';

export const ordersService = {
  getAll: () => apiClient.get<ApiResponse<Order[]>>('/orders'),
  create: (data: CreateOrderDto) => apiClient.post<ApiResponse<Order>>('/orders', data),
};
```

## Rules

- All HTTP requests must go through `apiClient`.
- Never manually add `Authorization` headers — the interceptor handles this.
- Never hardcode backend URLs — they come from `NEXT_PUBLIC_API_URL` via `src/config/env.ts`.
- Service files should be thin: they map API endpoints to typed function calls.
