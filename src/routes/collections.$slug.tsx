import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { getProductsByCategory, getCategoryName } from "@/lib/products";
import { categories } from "@/lib/data";

export const Route = createFileRoute("/collections/$slug")({
  loader: ({ params }) => {
    const cat = categories.find((c) => c.slug === params.slug);
    if (!cat) throw notFound();
    return { category: cat };
  },
  head: ({ loaderData }) => {
    const name = loaderData?.category.name ?? "Category";
    return {
      meta: [
        { title: `${name} — GhorerBazar` },
        { name: "description", content: `Shop premium ${name} products at GhorerBazar. Authentic, pure and delivered fresh.` },
        { property: "og:title", content: `${name} — GhorerBazar` },
        { property: "og:description", content: `Shop premium ${name} at GhorerBazar.` },
      ],
    };
  },
  component: CollectionPage,
  notFoundComponent: () => (
    <PageLayout>
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-foreground">Category not found</h1>
        <Link to="/shop" className="mt-4 inline-block text-primary hover:underline">Back to Shop</Link>
      </div>
    </PageLayout>
  ),
});

function CollectionPage() {
  const { slug } = Route.useParams();
  const products = getProductsByCategory(slug);
  const name = getCategoryName(slug);

  return (
    <PageLayout>
      <PageHero
        title={name}
        breadcrumbs={[{ label: "Shop", to: "/shop" }, { label: name }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-6">
        {products.length === 0 ? (
          <div className="bg-card border border-border rounded-lg p-10 text-center">
            <p className="text-muted-foreground">No products available in this category yet.</p>
            <Link to="/shop" className="inline-block mt-3 text-primary hover:underline text-sm">Browse all products</Link>
          </div>
        ) : (
          <>
            <p className="text-sm text-muted-foreground mb-4">{products.length} products</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </>
        )}
      </div>
    </PageLayout>
  );
}
