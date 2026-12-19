import { createFileRoute, Link } from "@tanstack/react-router";
import { Package } from "lucide-react";

export const Route = createFileRoute("/account/orders")({
  component: OrdersPage,
});

function OrdersPage() {
  // Mock — single recent order from last checkout if present
  let recent: { orderId: string; total: number; items: number } | null = null;
  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem("sg_last_order") ?? localStorage.getItem("gb_last_order");
      if (raw) recent = JSON.parse(raw);
    } catch {
      // ignore
    }
  }

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h2 className="text-lg font-bold text-foreground mb-4">My Orders</h2>
      {!recent ? (
        <div className="text-center py-10">
          <Package className="mx-auto text-muted-foreground" size={40} />
          <p className="mt-3 text-sm text-muted-foreground">You have no orders yet.</p>
          <Link to="/shop" className="mt-4 inline-block bg-primary text-primary-foreground px-5 py-2 rounded-md text-sm">Start Shopping</Link>
        </div>
      ) : (
        <div className="border border-border rounded-lg p-4 flex items-center justify-between">
          <div>
            <p className="font-semibold text-foreground">Order {recent.orderId}</p>
            <p className="text-xs text-muted-foreground">{recent.items} item(s) · ৳{recent.total.toLocaleString()}</p>
          </div>
          <span className="text-xs px-2 py-1 rounded bg-success/10 text-success font-medium">Confirmed</span>
        </div>
      )}
    </div>
  );
}
