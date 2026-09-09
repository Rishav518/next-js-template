'use client';

import { useCallback, useSyncExternalStore } from 'react';

/**
 * Track a CSS media query.
 *
 * Returns `false` on the server and during hydration — the server has no
 * viewport, so any other answer would risk a mismatch — then the real value.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    [query]
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
}
