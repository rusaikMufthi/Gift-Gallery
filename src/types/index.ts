/**
 * Domain types for Gift Gallery.
 *
 * These types are the single source of truth for the presentation layer and
 * mirror the Prisma models. Keeping them decoupled from Prisma lets us swap
 * the underlying data source (seed data, Prisma/PostgreSQL, or a headless CMS)
 * without touching UI components.
 */

export type Currency = "GBP" | "USD" | "EUR";

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  image: string;
  featured: boolean;
}

export interface Occasion {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  image: string;
  month?: number;
  featured: boolean;
}

export interface Recipient {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  image: string;
  featured: boolean;
}

export interface Interest {
  id: string;
  slug: string;
  name: string;
  icon: string;
}

export interface Merchant {
  id: string;
  slug: string;
  name: string;
  description: string;
  logo: string;
  website: string;
  rating: number;
  commissionRate: number;
  affiliateTag: string;
  featured: boolean;
  categories: string[];
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  shortDesc: string;
  images: string[];
  price: number;
  originalPrice?: number;
  currency: Currency;
  rating: number;
  reviewCount: number;
  features: string[];
  pros: string[];
  cons: string[];
  specs: ProductSpec[];
  affiliateUrl: string;
  trackingId: string;
  commission: number;
  featured: boolean;
  editorsPick: boolean;
  bestSeller: boolean;
  trending: boolean;
  createdAt: string;
  categorySlug: string;
  merchantSlug: string;
  occasionSlugs: string[];
  recipientSlugs: string[];
  interestSlugs: string[];
}

export interface Author {
  id: string;
  slug: string;
  name: string;
  bio: string;
  avatar: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  featured: boolean;
  readingTime: number;
  publishedAt: string;
  authorSlug: string;
  categorySlug: string;
  tagSlugs: string[];
}

export interface BlogCategory {
  id: string;
  slug: string;
  name: string;
}

export interface BlogTag {
  id: string;
  slug: string;
  name: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
}

export interface Faq {
  question: string;
  answer: string;
}

export type BudgetTier = "under-20" | "20-50" | "50-100" | "luxury";

export interface BudgetRange {
  id: BudgetTier;
  label: string;
  min: number;
  max: number;
}

/** Filters accepted by the product search/query service. */
export interface ProductQuery {
  q?: string;
  category?: string;
  occasion?: string;
  recipient?: string;
  interest?: string;
  merchant?: string;
  budget?: BudgetTier;
  minPrice?: number;
  maxPrice?: number;
  sort?: ProductSort;
  page?: number;
  perPage?: number;
}

export type ProductSort =
  | "relevance"
  | "price-asc"
  | "price-desc"
  | "rating"
  | "newest";

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
}
