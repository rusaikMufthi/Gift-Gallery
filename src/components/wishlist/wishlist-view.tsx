"use client";

import type { Product } from "@/types";
import { useWishlist } from "@/hooks/use-wishlist";
import { ProductGrid } from "@/components/products/product-grid";
import { EmptyState } from "@/components/shared/empty-state";
import { ProductGridSkeleton } from "@/components/products/product-grid-skeleton";
import { Heart } from "lucide-react";

/** Renders the saved products from the client-side wishlist. */
export function WishlistView({ allProducts }: { allProducts: Product[] }) {
  const { ids, hydrated } = useWishlist();

  if (!hydrated) {
    return <ProductGridSkeleton count={4} />;
  }

  const saved = allProducts.filter((p) => ids.includes(p.id));

  if (saved.length === 0) {
    return (
      <EmptyState
        title="Your wishlist is empty"
        description="Tap the heart on any gift to save it here for later."
        actionHref="/products"
        actionLabel="Browse gifts"
        icon={<Heart className="h-7 w-7" />}
      />
    );
  }

  return <ProductGrid products={saved} />;
}
