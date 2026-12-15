import { ProductCard } from "./ProductCard";
import { topSellingProducts } from "@/lib/data";

export function TopSellingProducts() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6">
      <h2 className="text-xl font-bold text-foreground text-center mb-6">Top Selling Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {topSellingProducts.map((product) => (
          <ProductCard key={product.id} product={product} variant="horizontal" />
        ))}
      </div>
    </section>
  );
}
