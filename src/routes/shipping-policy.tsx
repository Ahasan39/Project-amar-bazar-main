import { createFileRoute } from "@tanstack/react-router";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/shipping-policy")({
  head: () => ({
    meta: [
      { title: "Shipping Policy — GhorerBazar" },
      { name: "description", content: "Delivery zones, charges, and timelines for GhorerBazar." },
    ],
  }),
  component: ShippingPage,
});

function ShippingPage() {
  return (
    <PageLayout>
      <PageHero title="Shipping Policy" breadcrumbs={[{ label: "Shipping Policy" }]} />
      <article className="mx-auto max-w-3xl px-4 py-10 text-foreground space-y-4">
        <h2 className="text-lg font-bold">Delivery Zones & Charges</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border mt-2">
            <thead className="bg-muted">
              <tr><th className="text-left p-2 border-b border-border">Zone</th><th className="text-left p-2 border-b border-border">Charge</th><th className="text-left p-2 border-b border-border">Time</th></tr>
            </thead>
            <tbody>
              <tr><td className="p-2 border-b border-border">Inside Dhaka</td><td className="p-2 border-b border-border">৳70 (Free over ৳1500)</td><td className="p-2 border-b border-border">1–2 days</td></tr>
              <tr><td className="p-2 border-b border-border">Outside Dhaka</td><td className="p-2 border-b border-border">৳130</td><td className="p-2 border-b border-border">2–4 days</td></tr>
            </tbody>
          </table>
        </div>
        <h2 className="text-lg font-bold mt-6">Order Confirmation</h2>
        <p>After placing your order, our team will call you within a few hours to confirm. Make sure your phone number is correct.</p>
        <h2 className="text-lg font-bold mt-6">Payment</h2>
        <p>Cash on Delivery, bKash and major cards are accepted at checkout.</p>
        <h2 className="text-lg font-bold mt-6">Tracking</h2>
        <p>Use your order ID on our Track Order page to follow the status of your delivery.</p>
      </article>
    </PageLayout>
  );
}
