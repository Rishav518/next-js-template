'use client';

import { useSyncExternalStore } from 'react';

/** Nothing to subscribe to — the answer changes once, at hydration. */
const subscribe = () => () => {};

/**
 * `false` during server rendering and hydration, `true` afterwards. Use it to
 * gate anything whose first render would not match the server's markup.
 *
 * This reads the answer from React's own hydration state rather than setting
 * it in an effect, so there is no extra render and no cascade.
 */
export function useMounted(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true, // client
    () => false // server and hydration
  );
}
