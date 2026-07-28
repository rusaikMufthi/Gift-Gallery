import {
  categories,
  occasions,
  recipients,
  interests,
} from "@/data";
import type { Category, Interest, Occasion, Recipient } from "@/types";

/**
 * Taxonomy service — read access to categories, occasions, recipients and
 * interests. Async signatures keep the API identical when swapping the seed
 * data source for Prisma/PostgreSQL.
 */

export async function getCategories(): Promise<Category[]> {
  return categories;
}

export async function getFeaturedCategories(): Promise<Category[]> {
  return categories.filter((c) => c.featured);
}

export async function getCategoryBySlug(
  slug: string,
): Promise<Category | undefined> {
  return categories.find((c) => c.slug === slug);
}

export async function getOccasions(): Promise<Occasion[]> {
  return occasions;
}

export async function getFeaturedOccasions(): Promise<Occasion[]> {
  return occasions.filter((o) => o.featured);
}

export async function getOccasionBySlug(
  slug: string,
): Promise<Occasion | undefined> {
  return occasions.find((o) => o.slug === slug);
}

export async function getRecipients(): Promise<Recipient[]> {
  return recipients;
}

export async function getFeaturedRecipients(): Promise<Recipient[]> {
  return recipients.filter((r) => r.featured);
}

export async function getRecipientBySlug(
  slug: string,
): Promise<Recipient | undefined> {
  return recipients.find((r) => r.slug === slug);
}

export async function getInterests(): Promise<Interest[]> {
  return interests;
}

export async function getInterestBySlug(
  slug: string,
): Promise<Interest | undefined> {
  return interests.find((i) => i.slug === slug);
}
