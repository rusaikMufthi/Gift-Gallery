"use client";

import * as React from "react";
import { usePathname, useSearchParams } from "next/navigation";
import type { Product, ProductSort } from "@/types";
import { PRODUCTS_PER_PAGE } from "@/constants/site";
import { clamp } from "@/lib/utils";
import { ProductGrid } from "@/components/products/product-grid";
import { Pagination } from "@/components/shared/pagination";
import { SortSelect } from "@/components/products/sort-select";

/**
 * Client-side collection browser for statically-generated pages
 * (category / occasion / recipient). Keeping these pages free of server
 * `searchParams` lets them stay fully static, so unknown slugs return a real
 * 404. Sort + pagination are handled here and reflected in the URL for
 * shareable, crawlable links (all product links remain in the DOM for SEO).
 */
export function ProductCollection({ products }: { products: Product[] }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const sort = (searchParams.get("sort") as ProductSort) || "relevance";
  const requestedPage = Number(searchParams.get("page") ?? "1") || 1;

  const sorted = React.useMemo(() => {
    const items = [...products];
    switch (sort) {
      case "price-asc":
        return items.sort((a, b) => a.price - b.price);
      case "price-desc":
        return items.sort((a, b) => b.price - a.price);
      case "rating":
        return items.sort((a, b) => b.rating - a.rating);
      case "newest":
        return items.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );
      default:
        return items;
    }
  }, [products, sort]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / PRODUCTS_PER_PAGE));
  const page = clamp(requestedPage, 1, totalPages);
  const start = (page - 1) * PRODUCTS_PER_PAGE;
  const pageItems = sorted.slice(start, start + PRODUCTS_PER_PAGE);

  const buildHref = (targetPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    if (sort && sort !== "relevance") params.set("sort", sort);
    if (targetPage > 1) params.set("page", String(targetPage));
    else params.delete("page");
    const qs = params.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          {sorted.length.toLocaleString()}{" "}
          {sorted.length === 1 ? "gift" : "gifts"} found
        </p>
        <SortSelect current={sort} />
      </div>

      <ProductGrid products={pageItems} priorityCount={4} />

      <Pagination page={page} totalPages={totalPages} buildHref={buildHref} />
    </div>
  );
}
