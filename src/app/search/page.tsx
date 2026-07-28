import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/page-header";
import { SearchBar } from "@/components/search/search-bar";
import { ProductBrowser } from "@/components/products/product-browser";
import { ProductGridSkeleton } from "@/components/products/product-grid-skeleton";

export const metadata = buildMetadata({
  title: "Search Gifts",
  description:
    "Search thousands of curated gift ideas by name, category, occasion, recipient, brand or budget.",
  path: "/search",
  noIndex: true,
});

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function SearchPage({ searchParams }: Props) {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q : undefined;

  return (
    <>
      <PageHeader
        title={q ? `Results for “${q}”` : "Search Gifts"}
        description="Find the perfect gift by name, brand, occasion or budget."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Search", href: "/search" },
        ]}
      >
        <div className="max-w-xl">
          <SearchBar defaultValue={q} />
        </div>
      </PageHeader>

      <div className="container-wide py-12">
        <Suspense fallback={<ProductGridSkeleton />}>
          <ProductBrowser searchParams={searchParams} basePath="/search" />
        </Suspense>
      </div>
    </>
  );
}
