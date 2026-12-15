import { createFileRoute } from "@tanstack/react-router";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — GhorerBazar" },
      { name: "description", content: "Terms governing the use of GhorerBazar's website and services." },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <PageLayout>
      <PageHero title="Terms & Conditions" breadcrumbs={[{ label: "Terms" }]} />
      <article className="mx-auto max-w-3xl px-4 py-10 text-foreground space-y-4">
        <p>By accessing and using GhorerBazar, you agree to comply with the following terms.</p>
        <h2 className="text-lg font-bold mt-6">1. Use of the Website</h2>
        <p>You agree to use this website for lawful purposes only and not to engage in any activity that may damage, disable, or impair its operation.</p>
        <h2 className="text-lg font-bold mt-6">2. Orders & Payment</h2>
        <p>All orders are subject to acceptance and product availability. Prices are listed in BDT (৳) and may change without notice. We accept Cash on Delivery, bKash, and major cards.</p>
        <h2 className="text-lg font-bold mt-6">3. Delivery</h2>
        <p>Delivery times are estimates. Inside Dhaka: 1–2 business days. Outside Dhaka: 2–4 business days. We are not liable for delays caused by carriers or unforeseen circumstances.</p>
        <h2 className="text-lg font-bold mt-6">4. Intellectual Property</h2>
        <p>All content on this website is the property of GhorerBazar and protected by copyright laws.</p>
        <h2 className="text-lg font-bold mt-6">5. Limitation of Liability</h2>
        <p>GhorerBazar is not liable for any indirect, incidental, or consequential damages arising from the use of our products or services.</p>
      </article>
    </PageLayout>
  );
}
