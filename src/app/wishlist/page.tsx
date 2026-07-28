import { getAllProducts } from "@/services";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/page-header";
import { WishlistView } from "@/components/wishlist/wishlist-view";

export const metadata = buildMetadata({
  title: "My Wishlist",
  description: "Your saved gift ideas, all in one place.",
  path: "/wishlist",
  noIndex: true,
});

export default async function WishlistPage() {
  const products = await getAllProducts();

  return (
    <>
      <PageHeader
        title="My Wishlist"
        description="The gifts you've saved for later."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Wishlist", href: "/wishlist" },
        ]}
      />
      <div className="container-wide py-12">
        <WishlistView allProducts={products} />
      </div>
    </>
  );
}
