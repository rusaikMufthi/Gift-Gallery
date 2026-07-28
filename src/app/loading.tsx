import { Skeleton } from "@/components/ui/skeleton";
import { ProductGridSkeleton } from "@/components/products/product-grid-skeleton";

export default function Loading() {
  return (
    <div className="container-wide py-16">
      <Skeleton className="mx-auto h-10 w-72" />
      <Skeleton className="mx-auto mt-4 h-5 w-96" />
      <div className="mt-12">
        <ProductGridSkeleton />
      </div>
    </div>
  );
}
