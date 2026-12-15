import {
  topSellingProducts,
  honeyProducts,
  dateProducts,
  cookingProducts,
  organicProducts,
  categories,
  type Product,
} from "./data";

// Combined catalog with category assignment for filtering / detail lookup
export interface CatalogProduct extends Product {
  category: string; // category slug
  description?: string;
  longDescription?: string;
  brand?: string;
  weight?: string;
}

const tag = (list: Product[], category: string, brand?: string): CatalogProduct[] =>
  list.map((p) => ({
    ...p,
    category,
    brand: brand ?? "GhorerBazar",
    description:
      "Premium quality, sourced directly from trusted producers. Pure, natural and authentic — delivered fresh to your doorstep.",
    longDescription:
      "GhorerBazar guarantees 100% pure and authentic products. Our items are carefully sourced, hygienically packed and delivered nationwide across Bangladesh. Cash on Delivery available. Free delivery inside Dhaka on orders over ৳1500.",
  }));

export const allProducts: CatalogProduct[] = [
  ...tag(topSellingProducts, "honey"),
  ...tag(honeyProducts, "honey", "Honeyraj"),
  ...tag(dateProducts, "dates", "Khejuri"),
  ...tag(cookingProducts, "oil-ghee", "Shosti Food"),
  ...tag(organicProducts, "organic", "Glarvest"),
];

export function getProductBySlug(slug: string): CatalogProduct | undefined {
  return allProducts.find((p) => p.slug === slug);
}

export function getProductsByCategory(slug: string): CatalogProduct[] {
  return allProducts.filter((p) => p.category === slug);
}

export function getProductsByBrand(brand: string): CatalogProduct[] {
  return allProducts.filter((p) => p.brand?.toLowerCase() === brand.toLowerCase());
}

export function searchProducts(query: string): CatalogProduct[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return allProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.brand?.toLowerCase().includes(q),
  );
}

export function getRelatedProducts(slug: string, limit = 6): CatalogProduct[] {
  const product = getProductBySlug(slug);
  if (!product) return allProducts.slice(0, limit);
  return allProducts.filter((p) => p.category === product.category && p.slug !== slug).slice(0, limit);
}

export function getCategoryName(slug: string): string {
  return categories.find((c) => c.slug === slug)?.name ?? slug;
}
