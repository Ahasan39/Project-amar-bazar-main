import { createFileRoute, Link } from "@tanstack/react-router";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { brands } from "@/lib/data";

export const Route = createFileRoute("/brands")({
  head: () => ({
    meta: [
      { title: "All Brands — GhorerBazar" },
      { name: "description", content: "Discover trusted brands available at GhorerBazar." },
    ],
  }),
  component: BrandsPage,
});

function BrandsPage() {
  return (
    <PageLayout>
      <PageHero title="All Brands" breadcrumbs={[{ label: "Brands" }]} />
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {brands.map((b) => (
            <Link
              key={b.id}
              to="/brands/$slug"
              params={{ slug: b.name.toLowerCase().replace(/\s+/g, "-") }}
              className="bg-card border border-border rounded-xl p-6 flex flex-col items-center hover:shadow-md hover:border-primary transition-all"
            >
              <img src={b.image} alt={b.name} className="h-20 w-auto object-contain" />
              <p className="mt-3 font-semibold text-foreground text-sm text-center">{b.name}</p>
            </Link>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
