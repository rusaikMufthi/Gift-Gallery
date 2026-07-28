import { notFound } from "next/navigation";
import {
  getOccasions,
  getOccasionBySlug,
  queryProducts,
} from "@/services";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/page-header";
import { ProductCollection } from "@/components/products/product-collection";
import { AdSlot } from "@/components/shared/ad-slot";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const occasions = await getOccasions();
  return occasions.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const occasion = await getOccasionBySlug(slug);
  if (!occasion) return buildMetadata({ title: "Occasion not found" });
  return buildMetadata({
    title: `${occasion.name} Gifts`,
    description: occasion.description,
    path: `/occasions/${occasion.slug}`,
    image: occasion.image,
  });
}

export default async function OccasionPage({ params }: Props) {
  const { slug } = await params;
  const occasion = await getOccasionBySlug(slug);
  if (!occasion) notFound();

  const { items } = await queryProducts({
    occasion: occasion.slug,
    perPage: 1000,
  });

  return (
    <>
      <PageHeader
        title={`${occasion.name} Gifts`}
        description={occasion.description}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Occasions", href: "/occasions" },
          { name: occasion.name, href: `/occasions/${occasion.slug}` },
        ]}
      />
      <div className="container-wide py-12">
        <AdSlot format="leaderboard" className="mb-10" />
        <ProductCollection products={items} />
      </div>
    </>
  );
}
