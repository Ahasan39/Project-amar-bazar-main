import { createFileRoute } from "@tanstack/react-router";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/refund-policy")({
  head: () => ({
    meta: [
      { title: "Refund Policy — SaudaGhor" },
      { name: "description", content: "How refunds and returns work at SaudaGhor." },
    ],
  }),
  component: RefundPage,
});

function RefundPage() {
  return (
    <PageLayout>
      <PageHero title="Refund & Return Policy" breadcrumbs={[{ label: "Refund Policy" }]} />
      <article className="mx-auto max-w-3xl px-4 py-10 text-foreground space-y-4">
        <p>We want you to be completely satisfied with your purchase. If you are not, here's how returns and refunds work.</p>
        <h2 className="text-lg font-bold mt-6">Eligible Returns</h2>
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li>Damaged or defective items reported within 24 hours of delivery.</li>
          <li>Wrong item delivered.</li>
          <li>Item significantly different from description.</li>
        </ul>
        <h2 className="text-lg font-bold mt-6">Non-Returnable</h2>
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li>Perishable food items once opened or used.</li>
          <li>Items returned after 24 hours of delivery.</li>
        </ul>
        <h2 className="text-lg font-bold mt-6">Refund Process</h2>
        <p>Once we receive and inspect the returned item, refunds are processed within 5–7 business days to the original payment method or as store credit.</p>
        <h2 className="text-lg font-bold mt-6">Contact</h2>
        <p>
          To initiate a return, call{" "}
          <a href="tel:+8801820007128" className="text-primary hover:underline">
            +880 1820-007128
          </a>{" "}
          or email{" "}
          <a href="mailto:info@saudaghor.com" className="text-primary hover:underline">
            info@saudaghor.com
          </a>
          .
        </p>
      </article>
    </PageLayout>
  );
}
