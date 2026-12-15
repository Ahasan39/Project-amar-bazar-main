import { createFileRoute, Link } from "@tanstack/react-router";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { getProductsByBrand } from "@/lib/products";
import { brands } from "@/lib/data";

export const Route = createFileRoute("/brands/$slug")({
  head: ({ params }) => {
    const name = params.slug.replace(/-/g, " ").replace(/\b\w/g, (c: string) => c.toUpperCase());
    return {
      meta: [
        { title: `${name} Products — GhorerBazar` },
        { name: "description", content: `Shop ${name} products at GhorerBazar.` },
      ],
    };
  },
  component: BrandPage,
});

function BrandPage() {
  const { slug } = Route.useParams();
  const brandName = slug.replace(/-/g, " ");
  const products = getProductsByBrand(brandName);
  const brand = brands.find((b) => b.name.toLowerCase() === brandName);
  const display = brand?.name ?? brandName.replace(/\b\w/g, (c: string) => c.toUpperCase());

  return (
    <PageLayout>
      <PageHero
        title={display}
        breadcrumbs={[{ label: "Brands", to: "/brands" }, { label: display }]}
      />
      <section className="mx-auto max-w-7xl px-4 py-6">
        {brand && (
          <div className="bg-card border border-border rounded-xl p-6 flex items-center gap-4 mb-6">
            <img src={brand.image} alt={brand.name} className="h-16 w-auto object-contain" />
            <div>
              <h2 className="font-bold text-foreground text-lg">{brand.name}</h2>
              <p className="text-sm text-muted-foreground">Authentic products by {brand.name}.</p>
            </div>
          </div>
        )}
        {products.length === 0 ? (
          <div className="bg-card border border-border rounded-xl p-10 text-center">
            <p className="text-muted-foreground">No products available from this brand yet.</p>
            <Link to="/shop" className="mt-3 inline-block text-primary hover:underline text-sm">Browse Shop</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </PageLayout>
  );
}
