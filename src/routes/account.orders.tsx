import { createFileRoute, Link } from "@tanstack/react-router";
import { Package } from "lucide-react";
import { AccountAuthGate } from "@/components/AccountAuthGate";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/account/orders")({
  component: OrdersPage,
});

function OrdersPage() {
  const { isAuthenticated, orders } = useAuth();

  if (!isAuthenticated) {
    return (
      <AccountAuthGate
        title="Sign in to view your orders"
        description="View your SaudaGhor order history and delivery status by signing in, or track any order directly with your Order ID."
      />
    );
  }

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
        <h2 className="text-lg font-bold text-foreground">My Orders</h2>
        <Link to="/track-order" className="text-xs font-medium text-primary hover:underline">
          Track by Order ID →
        </Link>
      </div>
      {orders.length === 0 ? (
        <div className="text-center py-10">
          <Package className="mx-auto text-muted-foreground" size={40} />
          <p className="mt-3 text-sm text-muted-foreground">You have no orders yet.</p>
          <Link
            to="/shop"
            className="mt-4 inline-block bg-primary text-primary-foreground px-5 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {orders.map((order) => (
            <li
              key={order.orderId}
              className="border border-border rounded-lg p-4 flex items-center justify-between gap-4 flex-wrap"
            >
              <div>
                <p className="font-semibold text-foreground text-sm">Order {order.orderId}</p>
                <p className="text-xs text-muted-foreground mt-0.5 tabular-nums">
                  {order.items} item{order.items === 1 ? "" : "s"} · ৳{order.total.toLocaleString()}
                  {order.date ? ` · ${order.date}` : ""}
                </p>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-success/10 text-success font-medium">
                {order.status ?? "Confirmed"}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
