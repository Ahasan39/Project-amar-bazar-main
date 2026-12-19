import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { allProducts } from "@/lib/products";
import { categories } from "@/lib/data";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop All Products — SaudaGhor" },
      { name: "description", content: "Browse our full collection of authentic groceries: honey, dates, oil, ghee, spices, nuts and more." },
      { property: "og:title", content: "Shop All Products — SaudaGhor" },
      { property: "og:description", content: "Browse our full collection of authentic groceries." },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const [activeCat, setActiveCat] = useState<string | null>(null);
  const [sort, setSort] = useState<"default" | "price-asc" | "price-desc" | "name">("default");
  const [maxPrice, setMaxPrice] = useState(5000);

  const filtered = useMemo(() => {
    let list = [...allProducts];
    if (activeCat) {
      list = list.filter((p) => p.category === activeCat || p.categories.includes(activeCat));
    }
    list = list.filter((p) => p.price <= maxPrice);
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [activeCat, sort, maxPrice]);

  return (
    <PageLayout>
      <PageHero title="Shop" breadcrumbs={[{ label: "Shop" }]} />
      <div className="mx-auto max-w-7xl px-4 py-6 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
        {/* Sidebar */}
        <aside className="space-y-6">
          <div className="bg-card border border-border rounded-lg p-4">
            <h3 className="font-semibold text-foreground mb-3">Categories</h3>
            <ul className="space-y-1.5 text-sm">
              <li>
                <button
                  onClick={() => setActiveCat(null)}
                  className={`w-full text-left px-2 py-1.5 rounded hover:bg-muted transition-colors ${activeCat === null ? "text-primary font-medium" : "text-foreground"}`}
                >
                  All Products
                </button>
              </li>
              {categories.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => setActiveCat(c.slug)}
                    className={`w-full text-left px-2 py-1.5 rounded hover:bg-muted transition-colors ${activeCat === c.slug ? "text-primary font-medium" : "text-foreground"}`}
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <h3 className="font-semibold text-foreground mb-3">Max Price</h3>
            <input
              type="range"
              min={100}
              max={5000}
              step={50}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <p className="text-sm text-muted-foreground mt-2">Up to ৳{maxPrice.toLocaleString()}</p>
          </div>
        </aside>

        {/* Grid */}
        <div>
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <p className="text-sm text-muted-foreground">{filtered.length} products</p>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="text-sm border border-border rounded-md px-3 py-1.5 bg-card text-foreground"
            >
              <option value="default">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name (A-Z)</option>
            </select>
          </div>
          {filtered.length === 0 ? (
            <div className="bg-card border border-border rounded-lg p-10 text-center">
              <p className="text-muted-foreground">No products match your filters.</p>
              <Link to="/shop" className="inline-block mt-3 text-primary hover:underline text-sm">Reset filters</Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
