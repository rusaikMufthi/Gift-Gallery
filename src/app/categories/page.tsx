import { getCategories } from "@/services";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/page-header";
import { CollectionCard } from "@/components/shared/collection-card";

export const metadata = buildMetadata({
  title: "Gift Categories",
  description:
    "Browse gifts by category — from tech and luxury to personalized, eco-friendly and experience gifts.",
  path: "/categories",
});

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <>
      <PageHeader
        title="Gift Categories"
        description="Find the perfect present by browsing our curated gift categories."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Categories", href: "/categories" },
        ]}
      />
      <div className="container-wide py-12">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {categories.map((c) => (
            <CollectionCard
              key={c.id}
              href={`/categories/${c.slug}`}
              name={c.name}
              description={c.description}
              image={c.image}
              icon={c.icon}
            />
          ))}
        </div>
      </div>
    </>
  );
}
