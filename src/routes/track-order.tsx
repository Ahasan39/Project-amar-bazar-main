import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Package } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/track-order")({
  head: () => ({
    meta: [
      { title: "Track Your Order — GhorerBazar" },
      { name: "description", content: "Check the status of your order in real time." },
    ],
  }),
  component: TrackOrderPage,
});

function TrackOrderPage() {
  const [submitted, setSubmitted] = useState<string | null>(null);

  return (
    <PageLayout>
      <PageHero title="Track Your Order" breadcrumbs={[{ label: "Track Order" }]} />
      <section className="mx-auto max-w-2xl px-4 py-10">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            setSubmitted(String(fd.get("orderId") || ""));
          }}
          className="bg-card border border-border rounded-xl p-6 space-y-4"
        >
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Order ID</label>
            <input name="orderId" required placeholder="e.g. GB-12345678" className="w-full border border-border rounded-md px-3 py-2.5 text-sm bg-background focus:border-primary focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Phone Number</label>
            <input name="phone" required type="tel" placeholder="+880 1XXX-XXXXXX" className="w-full border border-border rounded-md px-3 py-2.5 text-sm bg-background focus:border-primary focus:outline-none" />
          </div>
          <button type="submit" className="w-full bg-primary text-primary-foreground rounded-md py-2.5 font-semibold hover:bg-primary/90">
            Track Order
          </button>
        </form>

        {submitted && (
          <div className="mt-6 bg-card border border-border rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Package className="text-primary" size={28} />
              <div>
                <p className="font-semibold text-foreground">Order {submitted}</p>
                <p className="text-xs text-muted-foreground">Estimated delivery: 1–3 business days</p>
              </div>
            </div>
            <ol className="relative border-l-2 border-border ml-3 space-y-4 mt-6">
              {[
                { label: "Order Placed", done: true },
                { label: "Confirmed", done: true },
                { label: "Packed & Shipped", done: false },
                { label: "Out for Delivery", done: false },
                { label: "Delivered", done: false },
              ].map((s, i) => (
                <li key={i} className="ml-4">
                  <div className={`absolute -left-[9px] w-4 h-4 rounded-full border-2 ${s.done ? "bg-primary border-primary" : "bg-card border-border"}`} />
                  <p className={`text-sm ${s.done ? "font-semibold text-foreground" : "text-muted-foreground"}`}>{s.label}</p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </section>
    </PageLayout>
  );
}
