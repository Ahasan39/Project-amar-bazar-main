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

export interface ProductUsageStorage {
  usage: string;
  storage: string;
  shelfLife: string;
  origin: string;
}

// Combined catalog with accurate primary & secondary category assignment
export interface CatalogProduct extends Product {
  sku: string;
  category: string; // primary category slug
  categories: string[]; // all matching category slugs
  description: string;
  longDescription: string;
  brand: string;
  weight: string;
  highlights: string[];
  usageStorage: ProductUsageStorage;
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

const CATEGORY_SPECS: Record<
  string,
  {
    description: string;
    longDescription: string;
    highlights: string[];
    usageStorage: ProductUsageStorage;
  }
> = {
  "oil-ghee": {
    description:
      "Traditionally extracted, 100% pure and unrefined cooking essential with authentic aroma and zero artificial additives.",
    longDescription:
      "Carefully produced in small batches to preserve natural flavor, rich pungency, and essential fatty acids. SaudaGhor ensures every bottle and jar is hygienically sealed, free from chemical bleaching or synthetic preservatives, and delivered fresh across Bangladesh.",
    highlights: [
      "100% pure & unadulterated—zero mineral oil or synthetic essence",
      "Cold-pressed / slow-crafted to retain natural aroma and nutrients",
      "Hygienically packed in food-grade sealed containers",
      "Ideal for traditional Bangladeshi cooking, bhorta, and everyday meals",
    ],
    usageStorage: {
      usage:
        "Use for daily sautéing, traditional curry tempering, bhorta, or finishing warm dishes. Heat gently to preserve aroma.",
      storage: "Store tightly capped in a cool, dry place away from direct sunlight and moisture.",
      shelfLife: "12 months from packaging date",
      origin: "Sourced in Bangladesh (selected imports where noted)",
    },
  },
  honey: {
    description:
      "Raw, unfiltered natural honey harvested directly from trusted apiaries and forest beekeepers—no added sugar or syrup.",
    longDescription:
      "Collected at peak floral bloom and minimally strained so natural pollen, enzymes, and antioxidants remain intact. Every batch is quality-checked for purity and packed hygienically by SaudaGhor for your family's daily wellness.",
    highlights: [
      "100% raw, pure honey with zero added sugar or corn syrup",
      "Rich in natural antioxidants, enzymes, and floral aroma",
      "Sourced directly from trusted Sundarbans & seasonal beekeepers",
      "Tamper-evident food-grade jar for safe nationwide delivery",
    ],
    usageStorage: {
      usage:
        "Take 1–2 teaspoons in lukewarm water every morning, drizzle over breakfast, or pair with black seed and lemon.",
      storage:
        "Keep tightly sealed at room temperature. Avoid refrigerating—natural crystallization in cool weather is a sign of purity.",
      shelfLife: "24 months from harvest date",
      origin: "Bangladesh / Select Natural Apiaries",
    },
  },
  dates: {
    description:
      "Hand-selected, naturally sweet premium dates packed fresh for soft texture, rich nutrition, and everyday energy.",
    longDescription:
      "Carefully graded for size, freshness, and moisture so every bite delivers natural fiber, potassium, and sustained energy. Packed hygienically with zero glazing syrup or artificial preservatives—perfect for Ramadan, snacking, and gifting.",
    highlights: [
      "Hand-graded authentic dates with naturally soft, rich texture",
      "Zero added sugar, glucose glaze, or artificial preservatives",
      "Naturally high in dietary fiber, potassium, and antioxidants",
      "Sealed in moisture-lock packaging to maintain orchard freshness",
    ],
    usageStorage: {
      usage:
        "Enjoy straight from the pack as an energy snack, for Iftar, blended in smoothies, or paired with nuts and milk.",
      storage:
        "Keep sealed in a cool, dry place or refrigerate in an airtight container for extended softness.",
      shelfLife: "12 months when stored properly",
      origin: "Imported (Saudi Arabia / Egypt — varies by variety)",
    },
  },
  spices: {
    description:
      "Freshly cleaned and finely milled pure spices bursting with vibrant color, natural oils, and authentic Bangladeshi taste.",
    longDescription:
      "Selected from sun-dried whole harvests and ground in clean, low-heat mills to lock in natural essential oils. Free from artificial dyes, brick dust, or fillers so your curries taste genuinely homemade.",
    highlights: [
      "100% pure single-origin spice with zero artificial colors or fillers",
      "Cleaned, sun-dried, and milled fresh for maximum aroma",
      "Zip-lock / airtight food-grade pouch keeps potency intact",
      "Essential flavor foundation for everyday Bangladeshi kitchens",
    ],
    usageStorage: {
      usage:
        "Use a dry spoon when scooping and add during tempering or curry simmering to unlock full flavor.",
      storage:
        "Transfer to an airtight jar and store in a cool, dry cabinet away from stove steam.",
      shelfLife: "12 months from milling date",
      origin: "Locally sourced across Bangladesh",
    },
  },
  "flours-lentils": {
    description:
      "Clean, wholesome pantry staples milled and sorted hygienically for nutritious everyday family meals.",
    longDescription:
      "Sourced from trusted local growers and carefully cleaned to remove dust and impurities. SaudaGhor packs every bag fresh so you get consistent texture, natural taste, and reliable home-cooking results.",
    highlights: [
      "Carefully cleaned & hygienically packed with zero adulteration",
      "Retains natural fiber, texture, and wholesome aroma",
      "Consistent quality for daily rotis, pithas, dal, and festive dishes",
      "Moisture-protected packaging for safe doorstep delivery",
    ],
    usageStorage: {
      usage:
        "Rinse lentils before cooking; sift flours lightly before kneading or preparing batters and traditional desserts.",
      storage: "Store in a clean, dry airtight container away from humidity.",
      shelfLife: "6–9 months from packaging date",
      origin: "Bangladesh",
    },
  },
  rice: {
    description:
      "Clean, naturally aromatic grain carefully milled and graded for fluffy, flavorful everyday and festive meals.",
    longDescription:
      "Selected from trusted harvest lots and hygienically packed to keep grains whole, clean, and fresh. Free from artificial polishing or whitening agents.",
    highlights: [
      "Clean, uniform grains with natural taste and aroma",
      "Unbleached and free from artificial polishing agents",
      "Cooks evenly into light, flavorful servings",
      "Hygienically packed for moisture protection",
    ],
    usageStorage: {
      usage:
        "Rinse 2–3 times gently in cool water and soak 15–20 minutes before cooking for best grain separation.",
      storage: "Store in a cool, dry airtight container away from direct sunlight.",
      shelfLife: "12 months from milling date",
      origin: "Bangladesh",
    },
  },
  "functional-food": {
    description:
      "Clean, nutrient-dense organic superfood crafted to support daily immunity, digestion, and balanced wellness.",
    longDescription:
      "Carefully sourced from certified organic producers and packed without artificial sweeteners, synthetic colors, or unnecessary fillers. Designed to fit effortlessly into your daily health routine.",
    highlights: [
      "Pure, minimally processed functional nutrition with zero synthetic fillers",
      "Supports everyday digestive wellness, vitality, and clean living",
      "Lab-checked and sealed in protective food-grade packaging",
      "Backed by SaudaGhor's authenticity guarantee and Cash on Delivery",
    ],
    usageStorage: {
      usage:
        "Follow label serving size—dilute vinegars in warm water before drinking or stir powders into smoothies and yogurt.",
      storage: "Keep tightly closed in a cool, dark place away from heat and moisture.",
      shelfLife: "18–24 months from packaging date",
      origin: "Certified Organic Producers (Local & Imported)",
    },
  },
  beverage: {
    description:
      "Pure, naturally rich organic kitchen and beverage base crafted without artificial thickeners or preservatives.",
    longDescription:
      "Made from fresh organic harvests and sealed to preserve clean taste and natural creaminess. Versatile for smoothies, traditional curries, desserts, and nourishing drinks.",
    highlights: [
      "Pure organic ingredients with zero artificial preservatives",
      "Rich, clean flavor for drinks, smoothies, and cooking",
      "Hygienically sealed for freshness across nationwide delivery",
      "Cash on Delivery available throughout Bangladesh",
    ],
    usageStorage: {
      usage: "Shake well before opening. Use in curries, smoothies, coffee, or homemade desserts.",
      storage:
        "Store unopened in a cool, dry pantry. Refrigerate after opening and consume within 3–4 days.",
      shelfLife: "12–18 months unopened",
      origin: "Certified Organic (Sri Lanka / Import)",
    },
  },
  organic: {
    description:
      "Certified-quality organic food product sourced responsibly for clean, chemical-free family nutrition.",
    longDescription:
      "SaudaGhor guarantees 100% pure and authentic organic products. Every item is carefully vetted, hygienically packed, and delivered nationwide across Bangladesh with Cash on Delivery.",
    highlights: [
      "100% pure & responsibly sourced organic ingredients",
      "Zero synthetic preservatives, colors, or artificial flavors",
      "Hygienically packed to preserve freshness and nutrition",
      "Fast delivery inside Dhaka (free over ৳1,500) and nationwide",
    ],
    usageStorage: {
      usage: "Incorporate into your daily meals, beverages, or wellness routine as preferred.",
      storage: "Keep tightly sealed in a cool, dry place away from direct sunlight.",
      shelfLife: "12–24 months from packaging date",
      origin: "Trusted Organic Producers",
    },
  },
};

function parseWeightFromName(name: string): string {
  const match = name.match(/\b(\d+(?:\.\d+)?\s*(?:kg|gm|g|liter|ltr|l|ml))\b/i);
  return match ? match[1] : "Standard Pack";
}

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

    const spec = CATEGORY_SPECS[primary] ?? CATEGORY_SPECS.organic;

    return {
      ...p,
      sku: `SG-${String(p.id).padStart(3, "0")}`,
      category: primary,
      categories: Array.from(catSet),
      brand: brand ?? "SaudaGhor",
      weight: parseWeightFromName(p.name),
      description: spec.description,
      longDescription: spec.longDescription,
      highlights: spec.highlights,
      usageStorage: spec.usageStorage,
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

export function getRelatedProducts(slug: string, limit = 4): CatalogProduct[] {
  const product = getProductBySlug(slug);
  if (!product) return allProducts.slice(0, limit);

  const sameCategory = allProducts.filter(
    (p) =>
      p.slug !== slug &&
      (p.category === product.category || p.categories.includes(product.category)),
  );

  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  // Pad cleanly with store bestsellers so the desktop 4-column grid stays balanced
  const seen = new Set<string>([slug, ...sameCategory.map((p) => p.slug)]);
  const fallback = allProducts.filter((p) => !seen.has(p.slug));
  return [...sameCategory, ...fallback].slice(0, limit);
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
