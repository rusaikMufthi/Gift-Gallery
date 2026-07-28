"use client";

import * as React from "react";
import { useLocalStorage } from "./use-local-storage";

/**
 * Client-side wishlist stored in localStorage. In a future authenticated
 * experience this would sync to the `Wishlist` table via the API.
 */
export function useWishlist() {
  const [ids, setIds, hydrated] = useLocalStorage<string[]>(
    "gg:wishlist",
    [],
  );

  const toggle = React.useCallback(
    (productId: string) => {
      setIds((prev) =>
        prev.includes(productId)
          ? prev.filter((id) => id !== productId)
          : [...prev, productId],
      );
    },
    [setIds],
  );

  const has = React.useCallback(
    (productId: string) => ids.includes(productId),
    [ids],
  );

  return { ids, toggle, has, hydrated, count: ids.length };
}
