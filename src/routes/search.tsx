import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { searchProducts } from "@/lib/products";

interface SearchParams {
  q?: string;
}

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>): SearchParams => ({
    q: typeof search.q === "string" ? search.q : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Search — GhorerBazar" },
      { name: "description", content: "Search across our entire catalog of authentic groceries." },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const navigate = useNavigate();
  const [input, setInput] = useState(q ?? "");
  const results = useMemo(() => (q ? searchProducts(q) : []), [q]);

  return (
    <PageLayout>
      <PageHero title={q ? `Search results for "${q}"` : "Search"} breadcrumbs={[{ label: "Search" }]} />
      <section className="mx-auto max-w-7xl px-4 py-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            navigate({ to: "/search", search: { q: input.trim() || undefined } });
          }}
          className="max-w-xl mx-auto relative"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search for honey, dates, oil..."
            className="w-full border border-border rounded-md px-4 py-3 pr-12 text-sm bg-card focus:border-primary focus:outline-none"
          />
          <button type="submit" className="absolute right-0 top-0 h-full px-4 text-muted-foreground hover:text-primary">
            <Search size={18} />
          </button>
        </form>

        <div className="mt-8">
          {!q ? (
            <p className="text-center text-muted-foreground">Enter a keyword above to start searching.</p>
          ) : results.length === 0 ? (
            <div className="bg-card border border-border rounded-xl p-10 text-center">
              <p className="text-foreground font-medium">No results found</p>
              <p className="text-sm text-muted-foreground mt-1">Try a different keyword or browse our shop.</p>
              <Link to="/shop" className="mt-4 inline-block text-primary hover:underline">Browse Shop</Link>
            </div>
          ) : (
            <>
              <p className="text-sm text-muted-foreground mb-4">{results.length} result{results.length !== 1 ? "s" : ""}</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {results.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </PageLayout>
  );
}
