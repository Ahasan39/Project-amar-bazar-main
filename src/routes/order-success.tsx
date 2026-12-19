import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";

export const Route = createFileRoute("/order-success")({
  head: () => ({
    meta: [
      { title: "Order Confirmed — SaudaGhor" },
      { name: "description", content: "Thank you! Your order has been placed successfully." },
    ],
  }),
  component: OrderSuccessPage,
});

function OrderSuccessPage() {
  const [order, setOrder] = useState<{ orderId: string; total: number; items: number } | null>(null);
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem("sg_last_order") ?? localStorage.getItem("gb_last_order");
      if (raw) setOrder(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  return (
    <PageLayout>
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <CheckCircle2 size={72} className="mx-auto text-success" />
        <h1 className="mt-6 text-3xl font-bold text-foreground">Thank you for your order!</h1>
        <p className="mt-3 text-muted-foreground">We'll call you shortly to confirm and dispatch your items.</p>

        {order && (
          <div className="mt-8 bg-card border border-border rounded-xl p-6 text-left inline-block min-w-[280px]">
            <Row label="Order ID" value={order.orderId} />
            <Row label="Items" value={String(order.items)} />
            <Row label="Total" value={`৳${order.total.toLocaleString()}`} highlight />
          </div>
        )}

        <div className="mt-8 flex gap-3 justify-center flex-wrap">
          <Link to="/track-order" className="bg-primary text-primary-foreground px-5 py-2.5 rounded-md font-medium hover:bg-primary/90">Track Order</Link>
          <Link to="/shop" className="border border-border text-foreground px-5 py-2.5 rounded-md font-medium hover:border-primary">Continue Shopping</Link>
        </div>
      </div>
    </PageLayout>
  );
}

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex justify-between gap-8 py-1.5 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className={highlight ? "font-bold text-price text-base" : "font-medium text-foreground"}>{value}</span>
    </div>
  );
}
