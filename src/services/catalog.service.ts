import { products as initialProducts } from "@/data/products";
import type { Product } from "@/types";

const LOCAL_STORAGE_PRODUCTS_KEY = "gift_gallery_products_override";

/**
 * Get all products including any admin edits saved in local storage.
 */
export function getAdminProductsList(): Product[] {
  if (typeof window === "undefined") return initialProducts;
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_PRODUCTS_KEY);
    if (saved) {
      const overrides: Record<string, Partial<Product>> = JSON.parse(saved);
      return initialProducts.map((p) => {
        if (overrides[p.id] || overrides[p.slug]) {
          const match = overrides[p.id] || overrides[p.slug];
          return { ...p, ...match };
        }
        return p;
      });
    }
  } catch (e) {
    // Ignore parse error
  }
  return initialProducts;
}

/**
 * Find a specific product by ID or Slug with any admin overrides applied.
 */
export function getAdminProductById(idOrSlug: string): Product | undefined {
  const allProducts = getAdminProductsList();
  return allProducts.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
}

/**
 * Save edits to a product across sessions and tabs.
 */
export function saveAdminProductEdit(productId: string, updatedFields: Partial<Product>): boolean {
  if (typeof window === "undefined") return false;
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_PRODUCTS_KEY);
    const overrides: Record<string, Partial<Product>> = saved ? JSON.parse(saved) : {};
    overrides[productId] = { ...(overrides[productId] || {}), ...updatedFields };
    localStorage.setItem(LOCAL_STORAGE_PRODUCTS_KEY, JSON.stringify(overrides));
    return true;
  } catch (e) {
    console.error("Failed to save product edit:", e);
    return false;
  }
}
