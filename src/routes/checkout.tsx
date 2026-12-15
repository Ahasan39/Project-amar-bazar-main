import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — GhorerBazar" },
      { name: "description", content: "Complete your order securely. Cash on Delivery available." },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const navigate = useNavigate();
  const { detailedItems, subtotal, clearCart } = useCart();
  const [zone, setZone] = useState<"inside" | "outside">("inside");
  const [payment, setPayment] = useState<"cod" | "bkash" | "card">("cod");
  const shipping = zone === "inside" ? (subtotal > 1500 ? 0 : 70) : 130;
  const total = subtotal + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (detailedItems.length === 0) return;
    const orderId = `GB-${Date.now().toString().slice(-8)}`;
    if (typeof window !== "undefined") {
      localStorage.setItem("gb_last_order", JSON.stringify({ orderId, total, items: detailedItems.length }));
    }
    clearCart();
    navigate({ to: "/order-success" });
  };

  if (detailedItems.length === 0) {
    return (
      <PageLayout>
        <PageHero title="Checkout" breadcrumbs={[{ label: "Checkout" }]} />
        <div className="mx-auto max-w-3xl px-4 py-12 text-center">
          <p className="text-muted-foreground">Your cart is empty. Add items before checking out.</p>
          <Link to="/shop" className="mt-4 inline-block bg-primary text-primary-foreground px-6 py-2 rounded-md">Browse Shop</Link>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageHero title="Checkout" breadcrumbs={[{ label: "Cart", to: "/cart" }, { label: "Checkout" }]} />
      <form onSubmit={handleSubmit} className="mx-auto max-w-7xl px-4 py-6 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
        {/* Form */}
        <div className="space-y-5">
          <Section title="Contact Information">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Full Name" name="name" required />
              <Field label="Phone Number" name="phone" type="tel" required />
              <div className="sm:col-span-2">
                <Field label="Email (optional)" name="email" type="email" />
              </div>
            </div>
          </Section>

          <Section title="Shipping Address">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <Field label="Street Address" name="address" required />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-foreground mb-1">Delivery Zone</label>
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => setZone("inside")} className={`py-2 rounded-md border text-sm ${zone === "inside" ? "border-primary bg-primary/5 text-primary font-semibold" : "border-border text-foreground"}`}>
                    Inside Dhaka (৳70)
                  </button>
                  <button type="button" onClick={() => setZone("outside")} className={`py-2 rounded-md border text-sm ${zone === "outside" ? "border-primary bg-primary/5 text-primary font-semibold" : "border-border text-foreground"}`}>
                    Outside Dhaka (৳130)
                  </button>
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-foreground mb-1">Order Notes (optional)</label>
                <textarea name="notes" rows={3} className="w-full border border-border rounded-md px-3 py-2 text-sm bg-card focus:border-primary focus:outline-none" />
              </div>
            </div>
          </Section>

          <Section title="Payment Method">
            <div className="space-y-2">
              {[
                { id: "cod" as const, label: "Cash on Delivery", desc: "Pay when you receive your order" },
                { id: "bkash" as const, label: "bKash", desc: "Mobile financial service" },
                { id: "card" as const, label: "Credit/Debit Card", desc: "Visa, Mastercard, AmEx" },
              ].map((p) => (
                <label key={p.id} className={`flex items-start gap-3 p-3 rounded-md border cursor-pointer ${payment === p.id ? "border-primary bg-primary/5" : "border-border"}`}>
                  <input type="radio" name="payment" checked={payment === p.id} onChange={() => setPayment(p.id)} className="mt-1 accent-primary" />
                  <div>
                    <p className="font-medium text-foreground text-sm">{p.label}</p>
                    <p className="text-xs text-muted-foreground">{p.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </Section>
        </div>

        {/* Summary */}
        <aside className="bg-card border border-border rounded-xl p-5 h-fit lg:sticky lg:top-28">
          <h2 className="font-bold text-foreground text-lg mb-4">Your Order</h2>
          <ul className="divide-y divide-border mb-4">
            {detailedItems.map(({ product, qty }) => (
              <li key={product.slug} className="py-2 flex justify-between text-sm">
                <span className="flex-1 pr-2 line-clamp-1">{product.name} × {qty}</span>
                <span className="font-medium">৳{(product.price * qty).toLocaleString()}</span>
              </li>
            ))}
          </ul>
          <div className="space-y-1 text-sm border-t border-border pt-3">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>৳{subtotal.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{shipping === 0 ? "Free" : `৳${shipping}`}</span></div>
            <div className="flex justify-between text-base font-bold pt-2 border-t border-border mt-2"><span>Total</span><span className="text-price">৳{total.toLocaleString()}</span></div>
          </div>
          <button type="submit" className="mt-5 w-full bg-primary text-primary-foreground rounded-md py-3 font-semibold hover:bg-primary/90">
            Place Order
          </button>
        </aside>
      </form>
    </PageLayout>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <h2 className="font-bold text-foreground mb-3">{title}</h2>
      {children}
    </div>
  );
}

function Field({ label, name, type = "text", required, defaultValue }: { label: string; name: string; type?: string; required?: boolean; defaultValue?: string }) {
  return (
    <div>
      <label className="block text-sm font-medium text-foreground mb-1">{label}{required && <span className="text-destructive"> *</span>}</label>
      <input type={type} name={name} required={required} defaultValue={defaultValue} className="w-full border border-border rounded-md px-3 py-2 text-sm bg-card focus:border-primary focus:outline-none" />
    </div>
  );
}
