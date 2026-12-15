import { createFileRoute, Link } from "@tanstack/react-router";
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — GhorerBazar" },
      { name: "description", content: "Review items in your shopping cart and proceed to checkout." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { detailedItems, subtotal, count, updateQty, removeFromCart, clearCart } = useCart();
  const shipping = subtotal > 1500 ? 0 : subtotal > 0 ? 70 : 0;
  const total = subtotal + shipping;

  return (
    <PageLayout>
      <PageHero title="Shopping Cart" breadcrumbs={[{ label: "Cart" }]} />
      <section className="mx-auto max-w-7xl px-4 py-6">
        {detailedItems.length === 0 ? (
          <div className="bg-card border border-border rounded-xl p-12 text-center">
            <ShoppingBag size={48} className="mx-auto text-muted-foreground" />
            <h2 className="mt-4 text-xl font-bold text-foreground">Your cart is empty</h2>
            <p className="mt-2 text-sm text-muted-foreground">Looks like you haven't added anything yet.</p>
            <Link to="/shop" className="mt-6 inline-block bg-primary text-primary-foreground px-6 py-2.5 rounded-md font-medium hover:bg-primary/90">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
            {/* Items */}
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h2 className="font-semibold text-foreground">{count} Item{count !== 1 ? "s" : ""}</h2>
                <button onClick={clearCart} className="text-xs text-destructive hover:underline">Clear cart</button>
              </div>
              <ul className="divide-y divide-border">
                {detailedItems.map(({ product, qty }) => (
                  <li key={product.slug} className="p-4 flex gap-4">
                    <Link to="/products/$slug" params={{ slug: product.slug }} className="w-20 h-20 flex-shrink-0 rounded-md overflow-hidden bg-muted">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link to="/products/$slug" params={{ slug: product.slug }} className="font-medium text-foreground line-clamp-2 hover:text-primary">
                        {product.name}
                      </Link>
                      <p className="text-sm text-price font-semibold mt-1">৳{product.price.toLocaleString()}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <div className="flex items-center border border-border rounded-md">
                          <button onClick={() => updateQty(product.slug, qty - 1)} className="px-2 py-1 hover:bg-muted">
                            <Minus size={12} />
                          </button>
                          <span className="px-3 text-sm font-medium">{qty}</span>
                          <button onClick={() => updateQty(product.slug, qty + 1)} className="px-2 py-1 hover:bg-muted">
                            <Plus size={12} />
                          </button>
                        </div>
                        <button onClick={() => removeFromCart(product.slug)} className="text-destructive hover:bg-destructive/10 p-1.5 rounded">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-foreground">৳{(product.price * qty).toLocaleString()}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Summary */}
            <aside className="bg-card border border-border rounded-xl p-5 h-fit lg:sticky lg:top-28">
              <h2 className="font-bold text-foreground text-lg mb-4">Order Summary</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span className="font-medium">৳{subtotal.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span className="font-medium">{shipping === 0 ? "Free" : `৳${shipping}`}</span></div>
                <div className="border-t border-border pt-2 mt-2 flex justify-between text-base font-bold"><span>Total</span><span className="text-price">৳{total.toLocaleString()}</span></div>
              </div>
              <Link to="/checkout" className="mt-5 block w-full text-center bg-primary text-primary-foreground rounded-md py-3 font-semibold hover:bg-primary/90">
                Proceed to Checkout
              </Link>
              <Link to="/shop" className="mt-2 block text-center text-sm text-primary hover:underline">
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </section>
    </PageLayout>
  );
}
