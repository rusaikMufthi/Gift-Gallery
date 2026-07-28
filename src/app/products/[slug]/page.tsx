import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, X, Store } from "lucide-react";
import {
  getAllProducts,
  getProductBySlug,
  getRelatedProducts,
  getMerchantBySlug,
  getCategoryBySlug,
} from "@/services";
import type { Faq } from "@/types";
import { buildMetadata } from "@/lib/seo";
import { calcDiscount, formatPrice } from "@/lib/utils";
import { JsonLd } from "@/components/shared/json-ld";
import {
  productSchema,
  breadcrumbSchema,
  faqSchema,
} from "@/lib/structured-data";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { RatingStars } from "@/components/shared/rating-stars";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProductGrid } from "@/components/products/product-grid";
import { ProductGallery } from "@/components/products/product-gallery";
import { ProductActions } from "@/components/products/product-actions";
import { FaqSection } from "@/components/shared/faq-section";

interface Props {
  params: Promise<{ slug: string }>;
}

// Only the known catalogue slugs exist; unknown slugs return a real 404.
// When moving to a live database, switch to `dynamicParams = true` + revalidate.
export const dynamicParams = false;

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return buildMetadata({ title: "Product not found" });
  return buildMetadata({
    title: product.title,
    description: product.shortDesc || product.description.slice(0, 155),
    path: `/products/${product.slug}`,
    image: product.images[0],
  });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const [related, merchant, category] = await Promise.all([
    getRelatedProducts(product, 4),
    getMerchantBySlug(product.merchantSlug),
    getCategoryBySlug(product.categorySlug),
  ]);

  const discount = calcDiscount(product.price, product.originalPrice);
  const merchantName = merchant?.name ?? product.merchantSlug;

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "All Gifts", href: "/products" },
    ...(category
      ? [{ name: category.name, href: `/categories/${category.slug}` }]
      : []),
    { name: product.title, href: `/products/${product.slug}` },
  ];

  const productFaqs: Faq[] = [
    {
      question: `Where can I buy the ${product.title}?`,
      answer: `The ${product.title} is available from ${merchantName}. Click the buy button to be taken to their website to complete your purchase securely.`,
    },
    {
      question: "Do you handle the payment or delivery?",
      answer:
        "No. Gift Gallery is a discovery platform — all payments, delivery and returns are handled directly by the merchant, giving you their full customer protection.",
    },
    {
      question: "Is the price shown always accurate?",
      answer:
        "We keep prices as up to date as possible, but the merchant sets the final price. You'll always see the current price on their site before checkout.",
    },
  ];

  return (
    <>
      <div className="container-wide py-8">
        <Breadcrumbs items={crumbs} />

        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <ProductGallery images={product.images} title={product.title} />

          <div>
            <Link
              href={`/merchants/${product.merchantSlug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              <Store className="h-4 w-4" /> {merchantName}
            </Link>
            <h1 className="mt-2 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              {product.title}
            </h1>

            <div className="mt-4">
              <RatingStars
                rating={product.rating}
                count={product.reviewCount}
                size="md"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="text-3xl font-bold">
                {formatPrice(product.price, product.currency)}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-muted-foreground line-through">
                  {formatPrice(product.originalPrice, product.currency)}
                </span>
              )}
              {discount > 0 && (
                <Badge variant="accent">Save {discount}%</Badge>
              )}
            </div>

            <p className="mt-6 leading-relaxed text-muted-foreground">
              {product.description}
            </p>

            {product.features.length > 0 && (
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8">
              <ProductActions product={product} />
            </div>
          </div>
        </div>

        {/* Detail tabs */}
        <div className="mt-14">
          <Tabs defaultValue="details">
            <TabsList className="flex-wrap">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="specs">Specifications</TabsTrigger>
              <TabsTrigger value="pros-cons">Pros &amp; Cons</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>

            <TabsContent value="details">
              <div className="max-w-3xl space-y-4 text-muted-foreground">
                <p className="leading-relaxed">{product.description}</p>
                {product.features.length > 0 && (
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </TabsContent>

            <TabsContent value="specs">
              <dl className="max-w-2xl divide-y rounded-2xl border">
                {product.specs.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-center justify-between gap-4 px-5 py-3.5"
                  >
                    <dt className="text-sm text-muted-foreground">{s.label}</dt>
                    <dd className="text-sm font-medium">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </TabsContent>

            <TabsContent value="pros-cons">
              <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border bg-emerald-500/5 p-5">
                  <h3 className="font-semibold text-emerald-600 dark:text-emerald-400">
                    Pros
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {product.pros.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border bg-destructive/5 p-5">
                  <h3 className="font-semibold text-destructive">Cons</h3>
                  <ul className="mt-3 space-y-2">
                    {product.cons.map((c) => (
                      <li key={c} className="flex items-start gap-2 text-sm">
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="reviews">
              <div className="max-w-2xl rounded-2xl border border-dashed p-8 text-center">
                <RatingStars
                  rating={product.rating}
                  count={product.reviewCount}
                  size="md"
                  className="justify-center"
                />
                <p className="mt-4 text-sm text-muted-foreground">
                  Detailed customer reviews are coming soon. In the meantime,
                  you can read verified reviews on the merchant&apos;s website.
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* FAQ */}
        <div className="mt-14">
          <h2 className="text-2xl font-bold">Frequently asked questions</h2>
          <div className="mt-6">
            <FaqSection faqs={productFaqs} />
          </div>
        </div>
      </div>

      {/* Related / recommended */}
      {related.length > 0 && (
        <Section muted>
          <SectionHeading
            eyebrow="You might also like"
            title="Related Gifts"
          />
          <div className="mt-8">
            <ProductGrid products={related} />
          </div>
        </Section>
      )}

      <JsonLd data={productSchema(product, merchantName)} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema(productFaqs)} />
    </>
  );
}
