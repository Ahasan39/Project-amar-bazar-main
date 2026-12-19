import { createFileRoute } from "@tanstack/react-router";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — SaudaGhor" },
      { name: "description", content: "How we collect, use and protect your personal information." },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <PageLayout>
      <PageHero title="Privacy Policy" breadcrumbs={[{ label: "Privacy Policy" }]} />
      <article className="mx-auto max-w-3xl px-4 py-10 prose prose-sm text-foreground space-y-4">
        <p>Last updated: January 2025</p>
        <h2 className="text-lg font-bold mt-6">1. Information We Collect</h2>
        <p>We collect personal information you provide when placing an order, such as name, phone, email, and delivery address. We also collect non-personal usage data to improve our services.</p>
        <h2 className="text-lg font-bold mt-6">2. How We Use Your Information</h2>
        <p>Your information is used solely to process orders, deliver products, send order updates, and provide customer support. We never sell or rent your data to third parties.</p>
        <h2 className="text-lg font-bold mt-6">3. Data Security</h2>
        <p>We use industry-standard encryption and security practices to protect your personal data against unauthorized access.</p>
        <h2 className="text-lg font-bold mt-6">4. Cookies</h2>
        <p>We use essential cookies to keep your cart and login state. You can disable cookies in your browser, but some features may not work properly.</p>
        <h2 className="text-lg font-bold mt-6">5. Contact</h2>
        <p>
          For privacy questions, email us at{" "}
          <a href="mailto:info@saudaghor.com" className="text-primary hover:underline">
            info@saudaghor.com
          </a>
          .
        </p>
      </article>
    </PageLayout>
  );
}
