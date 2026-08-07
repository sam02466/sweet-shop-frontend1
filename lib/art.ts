import type { ArtVariant, Category } from "./types";

/**
 * The backend has no concept of placeholder art (it's a purely frontend
 * rendering choice — see components/product/ProductArt.tsx), so anywhere
 * a real API response only gives us a category, this derives which
 * placeholder to show. Previously inlined in app/admin/products/page.tsx;
 * extracted here so lib/api-client.ts can use the same mapping.
 */
export const ART_BY_CATEGORY: Record<Category, ArtVariant> = {
  SWEETS: "ladoo",
  NAMKEEN: "namkeen",
  SNACKS: "namkeen",
  SEASONAL: "jalebi",
};

export function artVariantForCategory(category: Category): ArtVariant {
  return ART_BY_CATEGORY[category];
}
