import type { ProductQuery, ProductSort } from "@/types";
import { queryProducts } from "@/services";
import { ProductGrid } from "@/components/products/product-grid";
import { Pagination } from "@/components/shared/pagination";
import { SortSelect } from "@/components/products/sort-select";

type SearchParams = Record<string, string | string[] | undefined>;

interface ProductBrowserProps {
  /** Base filters applied on top of the URL search params (e.g. category). */
  baseQuery?: ProductQuery;
  /**
   * URL search params for this request, as a Promise. Passing the promise (and
   * awaiting it here rather than in the page) keeps the page shell static so
   * unknown slugs still return a proper 404 via `dynamicParams = false`.
   */
  searchParams: Promise<SearchParams>;
  /** Path used to build pagination links (without query string). */
  basePath: string;
}

const asString = (v: string | string[] | undefined) =>
  Array.isArray(v) ? v[0] : v;

/**
 * Server component that runs a product query from URL params and renders the
 * grid, sort control and crawlable pagination. Reused by every listing page.
 */
export async function ProductBrowser({
  baseQuery = {},
  searchParams,
  basePath,
}: ProductBrowserProps) {
  const sp = await searchParams;
  const sort = (asString(sp.sort) as ProductSort) ?? "relevance";
  const page = Number(asString(sp.page) ?? "1") || 1;
  const q = asString(sp.q);
  const budget = asString(sp.budget) as ProductQuery["budget"];
  const merchant = asString(sp.merchant);

  const result = await queryProducts({
    ...baseQuery,
    q: q ?? baseQuery.q,
    budget: budget ?? baseQuery.budget,
    merchant: merchant ?? baseQuery.merchant,
    sort,
    page,
  });

  const buildHref = (targetPage: number) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (budget) params.set("budget", budget);
    if (merchant) params.set("merchant", merchant);
    if (sort && sort !== "relevance") params.set("sort", sort);
    if (targetPage > 1) params.set("page", String(targetPage));
    const qs = params.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          {result.total.toLocaleString()}{" "}
          {result.total === 1 ? "gift" : "gifts"} found
        </p>
        <SortSelect current={sort} />
      </div>

      <ProductGrid products={result.items} priorityCount={4} />

      <Pagination
        page={result.page}
        totalPages={result.totalPages}
        buildHref={buildHref}
      />
    </div>
  );
}
