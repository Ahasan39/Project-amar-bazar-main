import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { useCart } from "@/lib/cart";
import { allProducts } from "@/lib/products";

export const Route = createFileRoute("/account/wishlist")({
  component: WishlistPage,
});

function WishlistPage() {
  const { wishlist } = useCart();
  const items = allProducts.filter((p) => wishlist.includes(p.slug));

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h2 className="text-lg font-bold text-foreground mb-4">Wishlist</h2>
      {items.length === 0 ? (
        <div className="text-center py-10">
          <Heart className="mx-auto text-muted-foreground" size={40} />
          <p className="mt-3 text-sm text-muted-foreground">Your wishlist is empty.</p>
          <Link to="/shop" className="mt-4 inline-block bg-primary text-primary-foreground px-5 py-2 rounded-md text-sm">Browse Shop</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {items.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
