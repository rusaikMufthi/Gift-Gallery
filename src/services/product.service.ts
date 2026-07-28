import { products } from "@/data";
import { budgetRanges, PRODUCTS_PER_PAGE } from "@/constants/site";
import type {
  BudgetTier,
  Paginated,
  Product,
  ProductQuery,
  ProductSort,
} from "@/types";
import { clamp } from "@/lib/utils";

/** Full product catalogue (unfiltered). */
export async function getAllProducts(): Promise<Product[]> {
  return products;
}

export async function getProductBySlug(
  slug: string,
): Promise<Product | undefined> {
  return products.find((p) => p.slug === slug);
}

export async function getProductsByMerchant(
  merchantSlug: string,
): Promise<Product[]> {
  return products.filter((p) => p.merchantSlug === merchantSlug);
}

/** Curated collections used across the homepage. */
export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  return products.filter((p) => p.featured).slice(0, limit);
}

export async function getTrendingProducts(limit = 8): Promise<Product[]> {
  return products.filter((p) => p.trending).slice(0, limit);
}

export async function getBestSellers(limit = 8): Promise<Product[]> {
  return products.filter((p) => p.bestSeller).slice(0, limit);
}

export async function getEditorsPicks(limit = 8): Promise<Product[]> {
  return products.filter((p) => p.editorsPick).slice(0, limit);
}

export async function getRecentlyAdded(limit = 8): Promise<Product[]> {
  return [...products]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, limit);
}

function matchesBudget(product: Product, tier?: BudgetTier): boolean {
  if (!tier) return true;
  const range = budgetRanges.find((b) => b.id === tier);
  if (!range) return true;
  return product.price >= range.min && product.price <= range.max;
}

function sortProducts(items: Product[], sort: ProductSort): Product[] {
  const sorted = [...items];
  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating);
    case "newest":
      return sorted.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
    default:
      return sorted;
  }
}

/**
 * Core product query with filtering, text search, sorting and pagination.
 * This is the single entry point powering search, categories, occasions,
 * recipients and merchant listing pages.
 */
export async function queryProducts(
  query: ProductQuery = {},
): Promise<Paginated<Product>> {
  const {
    q,
    category,
    occasion,
    recipient,
    interest,
    merchant,
    budget,
    minPrice,
    maxPrice,
    sort = "relevance",
    page = 1,
    perPage = PRODUCTS_PER_PAGE,
  } = query;

  const term = q?.trim().toLowerCase();

  let filtered = products.filter((p) => {
    if (category && p.categorySlug !== category) return false;
    if (occasion && !p.occasionSlugs.includes(occasion)) return false;
    if (recipient && !p.recipientSlugs.includes(recipient)) return false;
    if (interest && !p.interestSlugs.includes(interest)) return false;
    if (merchant && p.merchantSlug !== merchant) return false;
    if (!matchesBudget(p, budget)) return false;
    if (typeof minPrice === "number" && p.price < minPrice) return false;
    if (typeof maxPrice === "number" && p.price > maxPrice) return false;
    if (term) {
      const haystack = [
        p.title,
        p.description,
        p.shortDesc,
        p.categorySlug,
        p.merchantSlug,
        ...p.occasionSlugs,
        ...p.recipientSlugs,
        ...p.interestSlugs,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(term)) return false;
    }
    return true;
  });

  filtered = sortProducts(filtered, sort);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const safePage = clamp(page, 1, totalPages);
  const start = (safePage - 1) * perPage;
  const items = filtered.slice(start, start + perPage);

  return { items, total, page: safePage, perPage, totalPages };
}

/** Related products: same category, then same occasion/recipient overlap. */
export async function getRelatedProducts(
  product: Product,
  limit = 4,
): Promise<Product[]> {
  const scored = products
    .filter((p) => p.id !== product.id)
    .map((p) => {
      let score = 0;
      if (p.categorySlug === product.categorySlug) score += 3;
      score += p.occasionSlugs.filter((o) =>
        product.occasionSlugs.includes(o),
      ).length;
      score += p.recipientSlugs.filter((r) =>
        product.recipientSlugs.includes(r),
      ).length;
      score += p.interestSlugs.filter((i) =>
        product.interestSlugs.includes(i),
      ).length;
      return { product: p, score };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score || b.product.rating - a.product.rating);

  return scored.slice(0, limit).map((s) => s.product);
}

export interface GiftFinderInput {
  recipient?: string;
  occasion?: string;
  budget?: BudgetTier;
  interests?: string[];
}

/**
 * Gift Finder recommendation engine.
 *
 * Scores every product against the user's answers and returns the best
 * matches. A weighted scoring model keeps recommendations relevant even when
 * only some questions are answered.
 */
export async function recommendGifts(
  input: GiftFinderInput,
  limit = 12,
): Promise<Product[]> {
  const interestsSet = new Set(input.interests ?? []);

  const scored = products.map((p) => {
    let score = 0;

    if (input.recipient && p.recipientSlugs.includes(input.recipient)) {
      score += 4;
    }
    if (input.occasion && p.occasionSlugs.includes(input.occasion)) {
      score += 4;
    }
    if (input.budget && matchesBudget(p, input.budget)) {
      score += 3;
    }
    if (interestsSet.size > 0) {
      const overlap = p.interestSlugs.filter((i) => interestsSet.has(i)).length;
      score += overlap * 3;
    }

    // Quality signals as tie-breakers.
    score += p.rating / 2;
    if (p.bestSeller) score += 0.5;
    if (p.editorsPick) score += 0.5;

    return { product: p, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.product);
}

/** Lightweight search suggestions for the search box (titles + slugs). */
export async function getSearchSuggestions(
  term: string,
  limit = 6,
): Promise<Product[]> {
  const t = term.trim().toLowerCase();
  if (!t) return [];
  return products
    .filter(
      (p) =>
        p.title.toLowerCase().includes(t) ||
        p.shortDesc.toLowerCase().includes(t),
    )
    .slice(0, limit);
}
