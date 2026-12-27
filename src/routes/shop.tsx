import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { allProducts, getCategoryName, type CatalogProduct } from "@/lib/products";
import { categories } from "@/lib/data";

type SortOption = "featured" | "price-asc" | "price-desc" | "discount" | "name";
type ViewMode = "grid" | "list";

interface ShopSearchParams {
  cat?: string;
  q?: string;
  sort?: SortOption;
}

const MAX_CATALOG_PRICE = 5000;
const PAGE_SIZE = 16;

function isValidSort(value: unknown): value is SortOption {
  return (
    value === "featured" ||
    value === "price-asc" ||
    value === "price-desc" ||
    value === "discount" ||
    value === "name"
  );
}

function getDiscountPercent(product: CatalogProduct): number {
  if (!product.originalPrice || product.originalPrice <= product.price) return 0;
  return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
}

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): ShopSearchParams => ({
    cat: typeof search.cat === "string" && search.cat.trim() ? search.cat.trim() : undefined,
    q: typeof search.q === "string" && search.q.trim() ? search.q.trim() : undefined,
    sort: isValidSort(search.sort) ? search.sort : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Shop All Products — SaudaGhor" },
      {
        name: "description",
        content:
          "Browse SaudaGhor's full collection of authentic groceries: honey, dates, oil, ghee, spices, nuts and more.",
      },
      { property: "og:title", content: "Shop All Products — SaudaGhor" },
      { property: "og:description", content: "Browse our full collection of authentic groceries." },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/shop" });

  const [activeCat, setActiveCat] = useState<string | null>(search.cat ?? null);
  const [keyword, setKeyword] = useState(search.q ?? "");
  const [sort, setSort] = useState<SortOption>(search.sort ?? "featured");
  const [maxPrice, setMaxPrice] = useState(MAX_CATALOG_PRICE);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const drawerCloseRef = useRef<HTMLButtonElement | null>(null);

  // Sync from URL search params when navigated externally
  useEffect(() => {
    setActiveCat(search.cat ?? null);
    setKeyword(search.q ?? "");
    setSort(search.sort ?? "featured");
  }, [search.cat, search.q, search.sort]);

  // Reset pagination whenever filters or sort change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [activeCat, keyword, sort, maxPrice, inStockOnly, onSaleOnly]);

  // Mobile filter drawer Escape dismissal + scroll lock
  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => drawerCloseRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileFiltersOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileFiltersOpen]);

  const syncUrlParams = (next: Partial<ShopSearchParams>) => {
    const merged: ShopSearchParams = {
      cat: next.cat !== undefined ? next.cat : (activeCat ?? undefined),
      q: next.q !== undefined ? next.q : keyword.trim() || undefined,
      sort: next.sort !== undefined ? next.sort : sort === "featured" ? undefined : sort,
    };
    navigate({
      search: {
        cat: merged.cat || undefined,
        q: merged.q || undefined,
        sort: merged.sort && merged.sort !== "featured" ? merged.sort : undefined,
      },
      replace: true,
    });
  };

  const handleSelectCat = (slug: string | null) => {
    setActiveCat(slug);
    syncUrlParams({ cat: slug ?? undefined });
  };

  const handleKeywordChange = (value: string) => {
    setKeyword(value);
    syncUrlParams({ q: value.trim() || undefined });
  };

  const handleSortChange = (nextSort: SortOption) => {
    setSort(nextSort);
    syncUrlParams({ sort: nextSort === "featured" ? undefined : nextSort });
  };

  const resetFilters = () => {
    setActiveCat(null);
    setKeyword("");
    setSort("featured");
    setMaxPrice(MAX_CATALOG_PRICE);
    setInStockOnly(false);
    setOnSaleOnly(false);
    setVisibleCount(PAGE_SIZE);
    navigate({ search: {}, replace: true });
  };

  // Precompute category & quick-filter counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const c of categories) {
      counts[c.slug] = allProducts.filter(
        (p) => p.category === c.slug || p.categories.includes(c.slug),
      ).length;
    }
    return counts;
  }, []);

  const inStockTotal = useMemo(() => allProducts.filter((p) => p.inStock !== false).length, []);
  const onSaleTotal = useMemo(
    () => allProducts.filter((p) => getDiscountPercent(p) > 0 || Boolean(p.discount)).length,
    [],
  );

  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    let list = [...allProducts];

    if (activeCat) {
      list = list.filter((p) => p.category === activeCat || p.categories.includes(activeCat));
    }
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.categories.some((c) => c.toLowerCase().includes(q)),
      );
    }
    if (inStockOnly) {
      list = list.filter((p) => p.inStock !== false);
    }
    if (onSaleOnly) {
      list = list.filter((p) => getDiscountPercent(p) > 0 || Boolean(p.discount));
    }
    list = list.filter((p) => p.price <= maxPrice);

    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "discount") {
      list.sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a));
    } else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [activeCat, keyword, inStockOnly, onSaleOnly, maxPrice, sort]);

  const visibleProducts = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount]);

  const activeFilterCount =
    (activeCat ? 1 : 0) +
    (keyword.trim() ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (onSaleOnly ? 1 : 0) +
    (maxPrice < MAX_CATALOG_PRICE ? 1 : 0);

  const showingEnd = visibleProducts.length;
  const showingStart = filtered.length === 0 ? 0 : 1;
  const progressPct =
    filtered.length > 0 ? Math.min(100, Math.round((showingEnd / filtered.length) * 100)) : 0;

  const filterSidebarContent = (
    <div className="space-y-4">
      {/* Keyword Search */}
      <div className="bg-card border border-border rounded-xl p-4">
        <label
          htmlFor="shop-keyword"
          className="block text-xs font-bold uppercase tracking-wide text-foreground mb-2"
        >
          Search Catalog
        </label>
        <div className="relative">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="shop-keyword"
            type="text"
            value={keyword}
            onChange={(e) => handleKeywordChange(e.target.value)}
            placeholder="Honey, mustard oil, dates..."
            className="w-full rounded-lg border border-border bg-background pl-9 pr-8 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
          {keyword && (
            <button
              type="button"
              onClick={() => handleKeywordChange("")}
              aria-label="Clear search keyword"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Quick Filters */}
      <div className="bg-card border border-border rounded-xl p-4">
        <h3 className="text-xs font-bold uppercase tracking-wide text-foreground mb-3">
          Quick Filters
        </h3>
        <div className="space-y-2.5 text-sm">
          <label className="flex items-center justify-between gap-2 cursor-pointer select-none">
            <span className="inline-flex items-center gap-2 text-foreground">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="accent-primary w-4 h-4 rounded"
              />
              <span>In Stock Only</span>
            </span>
            <span className="text-xs text-muted-foreground tabular-nums">{inStockTotal}</span>
          </label>
          <label className="flex items-center justify-between gap-2 cursor-pointer select-none">
            <span className="inline-flex items-center gap-2 text-foreground">
              <input
                type="checkbox"
                checked={onSaleOnly}
                onChange={(e) => setOnSaleOnly(e.target.checked)}
                className="accent-primary w-4 h-4 rounded"
              />
              <span className="inline-flex items-center gap-1">
                <Tag size={13} className="text-primary" aria-hidden="true" />
                On Sale / Offer
              </span>
            </span>
            <span className="text-xs text-muted-foreground tabular-nums">{onSaleTotal}</span>
          </label>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-card border border-border rounded-xl p-4">
        <h3 className="text-xs font-bold uppercase tracking-wide text-foreground mb-3">
          Categories
        </h3>
        <ul className="space-y-1 text-sm">
          <li>
            <button
              type="button"
              onClick={() => handleSelectCat(null)}
              className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md transition-colors ${
                activeCat === null
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              <span>All Products</span>
              <span className="text-xs tabular-nums opacity-75">{allProducts.length}</span>
            </button>
          </li>
          {categories.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => handleSelectCat(c.slug)}
                className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md transition-colors ${
                  activeCat === c.slug
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                <span className="truncate">{c.name}</span>
                <span className="text-xs tabular-nums opacity-75">
                  {categoryCounts[c.slug] ?? 0}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Max Price */}
      <div className="bg-card border border-border rounded-xl p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold uppercase tracking-wide text-foreground">Max Price</h3>
          <span className="text-xs font-bold text-primary tabular-nums">
            ৳{maxPrice.toLocaleString()}
          </span>
        </div>
        <input
          type="range"
          min={150}
          max={MAX_CATALOG_PRICE}
          step={50}
          value={maxPrice}
          aria-label="Maximum price filter"
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-primary cursor-pointer"
        />
        <div className="flex items-center justify-between text-[11px] text-muted-foreground tabular-nums mt-1">
          <span>৳150</span>
          <span>৳{MAX_CATALOG_PRICE.toLocaleString()}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {[
            { label: "≤ ৳500", value: 500 },
            { label: "≤ ৳1,500", value: 1500 },
            { label: "All", value: MAX_CATALOG_PRICE },
          ].map((preset) => (
            <button
              key={preset.value}
              type="button"
              onClick={() => setMaxPrice(preset.value)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium border transition-colors ${
                maxPrice === preset.value
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-card py-2 text-xs font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
        >
          <RotateCcw size={13} aria-hidden="true" />
          Clear All Filters ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <PageLayout>
      <PageHero
        title={activeCat ? getCategoryName(activeCat) : "Shop All Products"}
        breadcrumbs={
          activeCat
            ? [{ label: "Shop", to: "/shop" }, { label: getCategoryName(activeCat) }]
            : [{ label: "Shop" }]
        }
      />

      <div className="mx-auto max-w-7xl px-4 lg:pr-24 xl:pr-4 py-6 grid grid-cols-1 lg:grid-cols-[256px_1fr] gap-6 items-start">
        {/* Desktop Sticky Filter Sidebar */}
        <aside aria-label="Product filters" className="hidden lg:block lg:sticky lg:top-36">
          {filterSidebarContent}
        </aside>

        {/* Main Merchandising Column */}
        <div className="min-w-0 space-y-4">
          {/* Merchandising Toolbar */}
          <div className="rounded-xl bg-card border border-border px-3.5 sm:px-4 py-3 flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2.5">
              {/* Mobile Filter Drawer Trigger */}
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
              >
                <SlidersHorizontal size={14} aria-hidden="true" />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <p className="text-xs sm:text-sm text-muted-foreground tabular-nums">
                {filtered.length === 0 ? (
                  "0 products found"
                ) : (
                  <>
                    Showing{" "}
                    <strong className="font-semibold text-foreground">
                      {showingStart}–{showingEnd}
                    </strong>{" "}
                    of <strong className="font-semibold text-foreground">{filtered.length}</strong>{" "}
                    products
                  </>
                )}
              </p>
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <label htmlFor="shop-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="shop-sort"
                value={sort}
                onChange={(e) => handleSortChange(e.target.value as SortOption)}
                className="text-xs sm:text-sm border border-border rounded-lg px-2.5 sm:px-3 py-1.5 bg-background text-foreground focus:border-primary focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="discount">Highest Discount</option>
                <option value="name">Name (A–Z)</option>
              </select>

              {/* Compact Grid / List View Toggle */}
              <div
                role="group"
                aria-label="Product layout view"
                className="hidden sm:inline-flex items-center rounded-lg border border-border bg-background p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                  aria-pressed={viewMode === "grid"}
                  className={`p-1.5 rounded-md transition-colors ${
                    viewMode === "grid"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <LayoutGrid size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  aria-label="List view"
                  aria-pressed={viewMode === "list"}
                  className={`p-1.5 rounded-md transition-colors ${
                    viewMode === "list"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <List size={15} />
                </button>
              </div>
            </div>
          </div>

          {/* Active Filter Chips */}
          {activeFilterCount > 0 && (
            <div className="flex items-center gap-2 flex-wrap text-xs">
              {activeCat && (
                <FilterChip
                  label={`Category: ${getCategoryName(activeCat)}`}
                  onRemove={() => handleSelectCat(null)}
                />
              )}
              {keyword.trim() && (
                <FilterChip
                  label={`Search: "${keyword.trim()}"`}
                  onRemove={() => handleKeywordChange("")}
                />
              )}
              {inStockOnly && (
                <FilterChip label="In Stock" onRemove={() => setInStockOnly(false)} />
              )}
              {onSaleOnly && <FilterChip label="On Sale" onRemove={() => setOnSaleOnly(false)} />}
              {maxPrice < MAX_CATALOG_PRICE && (
                <FilterChip
                  label={`Max ৳${maxPrice.toLocaleString()}`}
                  onRemove={() => setMaxPrice(MAX_CATALOG_PRICE)}
                />
              )}
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-primary hover:underline px-1.5 py-1"
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* Product Grid / Empty State */}
          {filtered.length === 0 ? (
            <div className="bg-card border border-border rounded-xl p-10 sm:p-12 text-center">
              <Sparkles className="mx-auto text-primary/70" size={36} aria-hidden="true" />
              <h2 className="mt-3 text-base font-bold text-foreground">No matching products</h2>
              <p className="mt-1 text-sm text-muted-foreground max-w-md mx-auto">
                Try broadening your price range, clearing search keywords, or switching categories.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex items-center gap-1.5 rounded-md bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                <RotateCcw size={14} aria-hidden="true" />
                Reset All Filters
              </button>
            </div>
          ) : viewMode === "list" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              {visibleProducts.map((p) => (
                <ProductCard key={p.id} product={p} variant="horizontal" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 [&>*]:w-full">
              {visibleProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}

          {/* Clean Stepping Pagination (Show More + Show All) */}
          {filtered.length > PAGE_SIZE && (
            <div className="pt-4 flex flex-col items-center gap-3">
              <div className="w-full max-w-xs space-y-1.5 text-center">
                <p className="text-xs text-muted-foreground tabular-nums">
                  Viewed {showingEnd} of {filtered.length} products
                </p>
                <div className="h-1.5 w-full rounded-full bg-border overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              {showingEnd < filtered.length ? (
                <div className="flex items-center gap-2.5 flex-wrap justify-center">
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((prev) => Math.min(filtered.length, prev + PAGE_SIZE))
                    }
                    className="rounded-lg bg-primary text-primary-foreground px-6 py-2.5 text-sm font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Show More ({Math.min(PAGE_SIZE, filtered.length - showingEnd)})
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleCount(filtered.length)}
                    className="rounded-lg border border-border bg-card text-foreground px-5 py-2.5 text-sm font-semibold hover:border-primary hover:text-primary transition-colors"
                  >
                    Show All ({filtered.length})
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setVisibleCount(PAGE_SIZE);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Back to top
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Slide-Over Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileFiltersOpen(false);
          }}
          className="lg:hidden fixed inset-0 z-[55] bg-black/55 backdrop-blur-xs flex justify-start"
        >
          <div className="w-[min(320px,88vw)] h-full bg-background shadow-2xl flex flex-col overflow-hidden">
            <div className="px-4 py-3.5 bg-card border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={16} className="text-primary" aria-hidden="true" />
                <h2 className="text-sm font-bold text-foreground">Filter Products</h2>
              </div>
              <button
                ref={drawerCloseRef}
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="w-8 h-8 rounded-full border border-border text-foreground hover:text-primary flex items-center justify-center"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain p-4">
              {filterSidebarContent}
            </div>

            <div className="p-3.5 bg-card border-t border-border flex items-center gap-2">
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-lg border border-border px-3.5 py-2.5 text-xs font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 rounded-lg bg-primary text-primary-foreground py-2.5 text-xs font-semibold hover:bg-primary/90 transition-colors tabular-nums"
              >
                Show {filtered.length} Product{filtered.length === 1 ? "" : "s"}
              </button>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 text-primary border border-primary/20 px-2.5 py-1 font-medium">
      <span>{label}</span>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${label} filter`}
        className="rounded-full p-0.5 hover:bg-primary/20 transition-colors"
      >
        <X size={11} />
      </button>
    </span>
  );
}
