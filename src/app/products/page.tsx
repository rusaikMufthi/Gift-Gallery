import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/page-header";
import { ProductBrowser } from "@/components/products/product-browser";
import { ProductGridSkeleton } from "@/components/products/product-grid-skeleton";

export const metadata = buildMetadata({
  title: "All Gifts",
  description:
    "Browse the full Gift Gallery catalogue — thousands of curated gift ideas across every category, occasion and budget.",
  path: "/products",
});

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ProductsPage({ searchParams }: Props) {
  return (
    <>
      <PageHeader
        title="All Gifts"
        description="Explore our full collection of hand-picked gift ideas."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "All Gifts", href: "/products" },
        ]}
      />
      <div className="container-wide py-12">
        <Suspense fallback={<ProductGridSkeleton />}>
          <ProductBrowser searchParams={searchParams} basePath="/products" />
        </Suspense>
      </div>
    </>
  );
}
