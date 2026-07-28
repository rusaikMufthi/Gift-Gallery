import { merchants } from "@/data";
import type { Merchant } from "@/types";

export async function getMerchants(): Promise<Merchant[]> {
  return merchants;
}

export async function getFeaturedMerchants(): Promise<Merchant[]> {
  return merchants.filter((m) => m.featured);
}

export async function getMerchantBySlug(
  slug: string,
): Promise<Merchant | undefined> {
  return merchants.find((m) => m.slug === slug);
}
