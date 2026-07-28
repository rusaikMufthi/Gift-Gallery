import type { Product } from "@/types";
import { ProductCard } from "./product-card";

/**
 * Horizontally scrollable product row for homepage collections.
 * Falls back gracefully to touch scrolling on mobile.
 */
export function ProductScroller({ products }: { products: Product[] }) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:px-0">
      <div className="flex gap-4 sm:gap-6">
        {products.map((product, i) => (
          <div
            key={product.id}
            className="w-56 shrink-0 sm:w-64 md:w-[17rem]"
          >
            <ProductCard product={product} index={i} />
          </div>
        ))}
      </div>
    </div>
  );
}
