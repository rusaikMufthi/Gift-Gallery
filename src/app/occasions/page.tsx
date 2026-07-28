import { getOccasions } from "@/services";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/page-header";
import { CollectionCard } from "@/components/shared/collection-card";

export const metadata = buildMetadata({
  title: "Gifts by Occasion",
  description:
    "Shop gifts for every occasion — birthdays, Christmas, weddings, anniversaries, Valentine's Day and more.",
  path: "/occasions",
});

export default async function OccasionsPage() {
  const occasions = await getOccasions();

  return (
    <>
      <PageHeader
        title="Shop by Occasion"
        description="Whatever you're celebrating, we'll help you find a gift to match the moment."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Occasions", href: "/occasions" },
        ]}
      />
      <div className="container-wide py-12">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {occasions.map((o) => (
            <CollectionCard
              key={o.id}
              href={`/occasions/${o.slug}`}
              name={o.name}
              description={o.description}
              image={o.image}
              icon={o.icon}
            />
          ))}
        </div>
      </div>
    </>
  );
}
