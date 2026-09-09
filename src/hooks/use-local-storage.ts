'use client';

import { useCallback, useMemo, useSyncExternalStore } from 'react';

/**
 * Fired after this tab writes. The native `storage` event only reaches *other*
 * tabs, so without this the component that made the change would not update.
 */
const LOCAL_EVENT = 'local-storage';

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    // Private mode or blocked storage.
    return null;
  }
}

function subscribeTo(key: string) {
  return (onChange: () => void) => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === key) onChange();
    };
    const handleLocal = (event: Event) => {
      if ((event as CustomEvent<string>).detail === key) onChange();
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener(LOCAL_EVENT, handleLocal);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(LOCAL_EVENT, handleLocal);
    };
  };
}

/**
 * State backed by `localStorage`, synchronised across tabs and within this one.
 *
 * The snapshot is the *raw string*, not the parsed value: `useSyncExternalStore`
 * compares snapshots by identity, and returning a freshly parsed object each
 * time would re-render forever. Parsing happens in a `useMemo` instead.
 *
 * Server renders and hydration always see `initialValue`, so this never causes
 * a hydration mismatch.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const subscribe = useMemo(() => subscribeTo(key), [key]);

  const raw = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => null
  );

  const value = useMemo<T>(() => {
    if (raw === null) return initialValue;
    try {
      return JSON.parse(raw) as T;
    } catch {
      // Corrupt entry — fall back rather than throwing in render.
      return initialValue;
    }
  }, [raw, initialValue]);

  const announce = useCallback(() => {
    window.dispatchEvent(new CustomEvent(LOCAL_EVENT, { detail: key }));
  }, [key]);

  const store = useCallback(
    (next: T | ((current: T) => T)) => {
      const resolved =
        next instanceof Function ? (next as (current: T) => T)(value) : next;
      try {
        window.localStorage.setItem(key, JSON.stringify(resolved));
      } catch {
        // Storage full or unavailable — nothing useful to do here.
      }
      announce();
    },
    [key, value, announce]
  );

  const remove = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore.
    }
    announce();
  }, [key, announce]);

  return [value, store, remove] as const;
}
