import { notFound } from "next/navigation";
import Image from "next/image";
import { ExternalLink, Star } from "lucide-react";
import {
  getMerchants,
  getMerchantBySlug,
  getProductsByMerchant,
} from "@/services";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/products/product-grid";
import { SectionHeading } from "@/components/shared/section-heading";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const merchants = await getMerchants();
  return merchants.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const merchant = await getMerchantBySlug(slug);
  if (!merchant) return buildMetadata({ title: "Merchant not found" });
  return buildMetadata({
    title: merchant.name,
    description: merchant.description,
    path: `/merchants/${merchant.slug}`,
    image: merchant.logo,
  });
}

export default async function MerchantPage({ params }: Props) {
  const { slug } = await params;
  const merchant = await getMerchantBySlug(slug);
  if (!merchant) notFound();

  const products = await getProductsByMerchant(merchant.slug);

  return (
    <>
      <div className="border-b bg-secondary/30">
        <div className="container-wide py-10">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Merchants", href: "/merchants" },
              { name: merchant.name, href: `/merchants/${merchant.slug}` },
            ]}
          />
          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border bg-background">
              <Image
                src={merchant.logo}
                alt={merchant.name}
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold tracking-tight">
                {merchant.name}
              </h1>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                {merchant.description}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="font-medium">
                    {merchant.rating.toFixed(1)}
                  </span>{" "}
                  rating
                </span>
                <span className="text-muted-foreground">
                  {products.length} products
                </span>
                {merchant.categories.map((c) => (
                  <Badge key={c} variant="secondary">
                    {c.replace(/-/g, " ")}
                  </Badge>
                ))}
              </div>
            </div>
            <Button asChild variant="outline">
              <a
                href={merchant.website}
                target="_blank"
                rel="nofollow noopener"
              >
                Visit website <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>

      <div className="container-wide py-12">
        <SectionHeading title={`Gifts from ${merchant.name}`} />
        <div className="mt-8">
          <ProductGrid products={products} priorityCount={4} />
        </div>
      </div>
    </>
  );
}
