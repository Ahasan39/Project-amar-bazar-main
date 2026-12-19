import { createFileRoute, notFound, Link, useNavigate } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Heart, Minus, Plus, ShoppingCart, Truck, Shield, RotateCcw } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { getProductBySlug, getRelatedProducts, getCategoryName } from "@/lib/products";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProductBySlug(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const product = loaderData?.product;
    if (!product) return { meta: [{ title: "Product — GhorerBazar" }] };
    return {
      meta: [
        { title: `${product.name} — GhorerBazar` },
        { name: "description", content: product.description ?? `Buy ${product.name} at GhorerBazar.` },
        { property: "og:title", content: `${product.name} — GhorerBazar` },
        { property: "og:description", content: product.description ?? `Buy ${product.name} at GhorerBazar.` },
        { property: "og:image", content: product.image },
        { name: "twitter:image", content: product.image },
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: () => (
    <PageLayout>
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-foreground">Product not found</h1>
        <Link to="/shop" className="mt-4 inline-block text-primary hover:underline">Back to Shop</Link>
      </div>
    </PageLayout>
  ),
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const navigate = useNavigate();
  const { addToCart, triggerFlyToCart, toggleWishlist, isInWishlist } = useCart();
  const mainImgRef = useRef<HTMLImageElement | null>(null);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"desc" | "reviews" | "shipping">("desc");

  const related = getRelatedProducts(product.slug);
  const wished = isInWishlist(product.slug);
  const savings = product.originalPrice ? product.originalPrice - product.price : 0;
  const inStock = product.inStock !== false;

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    addToCart(product.slug, qty);
    triggerFlyToCart({
      imageSrc: product.image,
      productName: product.name,
      sourceEl: mainImgRef.current ?? e.currentTarget,
    });
  };
  const handleBuy = () => {
    addToCart(product.slug, qty);
    navigate({ to: "/checkout" });
  };

  return (
    <PageLayout>
      <PageHero
        title={product.name}
        breadcrumbs={[
          { label: "Shop", to: "/shop" },
          { label: getCategoryName(product.category), to: `/collections/${product.category}` },
          { label: product.name },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image */}
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="aspect-square bg-muted">
              <img ref={mainImgRef} src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-2 p-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square rounded-md overflow-hidden border border-border bg-muted cursor-pointer hover:border-primary">
                  <img src={product.image} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">{product.name}</h1>
            <p className="text-sm text-muted-foreground mt-1">Brand: {product.brand}</p>

            <div className="flex items-center gap-3 mt-4">
              <span className="text-3xl font-bold text-price">৳{product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="text-lg text-price-old line-through">৳{product.originalPrice.toLocaleString()}</span>
              )}
              {savings > 0 && (
                <span className="bg-save/10 text-save text-xs font-semibold px-2 py-1 rounded">Save ৳{savings}</span>
              )}
            </div>

            <p className={`mt-3 text-sm font-medium ${inStock ? "text-success" : "text-destructive"}`}>
              {inStock ? "✓ In Stock" : "✗ Out of Stock"}
            </p>

            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{product.description}</p>

            {/* Quantity */}
            <div className="mt-6">
              <p className="text-sm font-medium text-foreground mb-2">Quantity</p>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-border rounded-md">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="px-3 py-2 text-foreground hover:bg-muted"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="px-4 py-2 font-medium min-w-[40px] text-center">{qty}</span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="px-3 py-2 text-foreground hover:bg-muted"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <button
                  onClick={() => toggleWishlist(product.slug)}
                  className={`w-11 h-11 rounded-md border border-border flex items-center justify-center transition-colors ${
                    wished ? "bg-primary text-primary-foreground border-primary" : "text-foreground hover:text-primary"
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart size={18} fill={wished ? "currentColor" : "none"} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-5 flex gap-3">
              <button
                onClick={handleAdd}
                disabled={!inStock}
                className="flex-1 flex items-center justify-center gap-2 rounded-md border border-primary py-3 text-sm font-semibold text-primary hover:bg-primary/5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart size={16} />
                Add To Cart
              </button>
              <button
                onClick={handleBuy}
                disabled={!inStock}
                className="flex-1 rounded-md bg-primary py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Buy Now
              </button>
            </div>

            {/* Trust badges */}
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              <div className="bg-muted rounded-lg p-3">
                <Truck className="mx-auto text-primary" size={20} />
                <p className="text-[11px] text-muted-foreground mt-1">Fast Delivery</p>
              </div>
              <div className="bg-muted rounded-lg p-3">
                <Shield className="mx-auto text-primary" size={20} />
                <p className="text-[11px] text-muted-foreground mt-1">100% Authentic</p>
              </div>
              <div className="bg-muted rounded-lg p-3">
                <RotateCcw className="mx-auto text-primary" size={20} />
                <p className="text-[11px] text-muted-foreground mt-1">Easy Returns</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-10">
          <div className="border-b border-border flex gap-6">
            {[
              { id: "desc" as const, label: "Description" },
              { id: "reviews" as const, label: "Reviews" },
              { id: "shipping" as const, label: "Shipping" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-1 py-3 text-sm font-medium border-b-2 transition-colors ${
                  tab === t.id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="py-6 text-sm text-foreground leading-relaxed">
            {tab === "desc" && <p>{product.longDescription}</p>}
            {tab === "reviews" && (
              <div>
                <p className="text-muted-foreground">No reviews yet. Be the first to review this product!</p>
              </div>
            )}
            {tab === "shipping" && (
              <ul className="space-y-2 text-muted-foreground list-disc list-inside">
                <li>Inside Dhaka: 1–2 business days, ৳70 delivery charge.</li>
                <li>Outside Dhaka: 2–4 business days, ৳130 delivery charge.</li>
                <li>Free delivery inside Dhaka on orders over ৳1500.</li>
                <li>Cash on Delivery available across Bangladesh.</li>
              </ul>
            )}
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-10">
            <h2 className="text-xl font-bold text-foreground mb-4">Related Products</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </section>
    </PageLayout>
  );
}
