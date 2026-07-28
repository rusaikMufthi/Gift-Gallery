import type { MetadataRoute } from "next";
import { siteConfig } from "@/constants/site";
import {
  getAllProducts,
  getCategories,
  getOccasions,
  getRecipients,
  getMerchants,
  queryPosts,
} from "@/services";

/** Dynamically generated XML sitemap covering all indexable routes. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;
  const now = new Date();

  const staticRoutes = [
    "",
    "/gift-finder",
    "/categories",
    "/occasions",
    "/recipients",
    "/merchants",
    "/products",
    "/blog",
    "/about",
    "/contact",
    "/privacy-policy",
    "/cookie-policy",
    "/affiliate-disclosure",
    "/disclaimer",
    "/terms",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const [products, categories, occasions, recipients, merchants, posts] =
    await Promise.all([
      getAllProducts(),
      getCategories(),
      getOccasions(),
      getRecipients(),
      getMerchants(),
      queryPosts({ perPage: 500 }),
    ]);

  const productRoutes = products.map((p) => ({
    url: `${base}/products/${p.slug}`,
    lastModified: new Date(p.createdAt),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const taxonomyRoutes = [
    ...categories.map((c) => `/categories/${c.slug}`),
    ...occasions.map((o) => `/occasions/${o.slug}`),
    ...recipients.map((r) => `/recipients/${r.slug}`),
    ...merchants.map((m) => `/merchants/${m.slug}`),
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const postRoutes = posts.items.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...productRoutes,
    ...taxonomyRoutes,
    ...postRoutes,
  ];
}
