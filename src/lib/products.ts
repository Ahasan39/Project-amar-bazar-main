import {
  topSellingProducts,
  honeyProducts,
  dateProducts,
  cookingProducts,
  organicProducts,
  categories,
  navCategories,
  type Product,
} from "./data";

// Combined catalog with accurate primary & secondary category assignment
export interface CatalogProduct extends Product {
  category: string; // primary category slug
  categories: string[]; // all matching category slugs
  description?: string;
  longDescription?: string;
  brand?: string;
  weight?: string;
}

const SLUG_CATEGORY_MAP: Record<string, { primary: string; extra?: string[] }> = {
  // Top selling products (accurate per-item categories)
  "sundarban-honey": { primary: "honey", extra: ["eid-2026"] },
  "mustard-oil-5l": { primary: "oil-ghee" },
  "lachcha-semai": { primary: "flours-lentils", extra: ["eid-2026"] },
  "gawa-ghee-1kg": { primary: "oil-ghee", extra: ["eid-2026"] },

  // Honey products with extra functional/seed tags
  "black-seed-honey": { primary: "honey", extra: ["functional-food"] },
  "african-honey": { primary: "honey", extra: ["organic"] },

  // Cooking essentials broken out accurately by real grocery category
  "gawa-ghee-500": { primary: "oil-ghee", extra: ["eid-2026"] },
  "mustard-2l": { primary: "oil-ghee" },
  "mustard-1l": { primary: "oil-ghee" },
  "masoor-dal": { primary: "flours-lentils" },
  "chili-powder": { primary: "spices" },
  cumin: { primary: "spices", extra: ["nuts-seeds"] },
  "mustard-seed": { primary: "spices", extra: ["nuts-seeds"] },
  "rice-flour": { primary: "flours-lentils", extra: ["rice"] },
  "laal-atta": { primary: "flours-lentils" },
  "rataboro-rice": { primary: "rice" },

  // Organic & functional food products with accurate cross-category tags
  "african-organic": { primary: "organic", extra: ["honey", "certified"] },
  "african-250": { primary: "organic", extra: ["honey", "certified"] },
  spirulina: { primary: "functional-food", extra: ["organic", "certified"] },
  "coconut-milk": { primary: "beverage", extra: ["organic", "certified"] },
  "coconut-sugar": { primary: "functional-food", extra: ["organic", "beverage", "certified"] },
  "apple-cider": { primary: "functional-food", extra: ["organic", "beverage", "certified"] },
  "apple-cider-250": { primary: "functional-food", extra: ["organic", "beverage", "certified"] },
  "healthy-gut": { primary: "functional-food", extra: ["organic", "beverage", "certified"] },
  "olive-oil": { primary: "oil-ghee", extra: ["organic", "certified"] },
  "coconut-vinegar": { primary: "functional-food", extra: ["organic", "certified"] },
};

const tag = (list: Product[], defaultCategory: string, brand?: string): CatalogProduct[] =>
  list.map((p) => {
    const mapped = SLUG_CATEGORY_MAP[p.slug];
    const primary = mapped?.primary ?? defaultCategory;
    const catSet = new Set<string>([primary, ...(mapped?.extra ?? [])]);

    if (defaultCategory === "dates") {
      catSet.add("eid-2026");
    }
    if (defaultCategory === "organic") {
      catSet.add("organic");
      catSet.add("certified");
    }
    if (p.badge === "offered" || p.discount || p.originalPrice) {
      catSet.add("offer-zone");
    }

    return {
      ...p,
      category: primary,
      categories: Array.from(catSet),
      brand: brand ?? "SaudaGhor",
      description:
        "Premium quality, sourced directly from trusted producers. Pure, natural and authentic — delivered fresh to your doorstep.",
      longDescription:
        "SaudaGhor guarantees 100% pure and authentic products. Our items are carefully sourced, hygienically packed and delivered nationwide across Bangladesh. Cash on Delivery available. Free delivery inside Dhaka on orders over ৳1500.",
    };
  });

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
  return allProducts.filter((p) => p.category === slug || p.categories.includes(slug));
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
      p.categories.some((c) => c.toLowerCase().includes(q)) ||
      p.brand?.toLowerCase().includes(q),
  );
}

export function getRelatedProducts(slug: string, limit = 6): CatalogProduct[] {
  const product = getProductBySlug(slug);
  if (!product) return allProducts.slice(0, limit);
  return allProducts
    .filter((p) => p.slug !== slug && (p.category === product.category || p.categories.includes(product.category)))
    .slice(0, limit);
}

export function getCategoryBySlug(slug: string): { name: string; slug: string } | undefined {
  const featured = categories.find((c) => c.slug === slug);
  if (featured) return { name: featured.name, slug: featured.slug };
  const nav = navCategories.find((c) => c.slug === slug);
  if (nav) return { name: nav.name, slug: nav.slug };
  return undefined;
}

export function getCategoryName(slug: string): string {
  return getCategoryBySlug(slug)?.name ?? slug;
}
