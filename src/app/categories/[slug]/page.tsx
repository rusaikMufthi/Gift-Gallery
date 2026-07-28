import { notFound } from "next/navigation";
import {
  getCategories,
  getCategoryBySlug,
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
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return buildMetadata({ title: "Category not found" });
  return buildMetadata({
    title: category.name,
    description: category.description,
    path: `/categories/${category.slug}`,
    image: category.image,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const { items } = await queryProducts({
    category: category.slug,
    perPage: 1000,
  });

  return (
    <>
      <PageHeader
        title={category.name}
        description={category.description}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Categories", href: "/categories" },
          { name: category.name, href: `/categories/${category.slug}` },
        ]}
      />
      <div className="container-wide py-12">
        <AdSlot format="leaderboard" className="mb-10" />
        <ProductCollection products={items} />
      </div>
    </>
  );
}
