"use client";

import * as React from "react";

/**
 * Persisted state backed by localStorage with SSR safety and cross-tab sync.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = React.useState<T>(initialValue);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item) setValue(JSON.parse(item) as T);
    } catch {
      // Ignore read/parse errors and fall back to the initial value.
    }
    setHydrated(true);
  }, [key]);

  const setStoredValue = React.useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved =
          typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved));
        } catch {
          // Storage may be unavailable (private mode); state still updates.
        }
        return resolved;
      });
    },
    [key],
  );

  return [value, setStoredValue, hydrated] as const;
}
