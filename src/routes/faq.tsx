import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { faqs } from "@/lib/content";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQs — GhorerBazar" },
      { name: "description", content: "Frequently asked questions about ordering, delivery, returns and payments at GhorerBazar." },
      { property: "og:title", content: "FAQs — GhorerBazar" },
      { property: "og:description", content: "Answers to common questions." },
    ],
  }),
  component: FAQPage,
});

function FAQPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <PageLayout>
      <PageHero title="Frequently Asked Questions" breadcrumbs={[{ label: "FAQ" }]} />
      <section className="mx-auto max-w-3xl px-4 py-10 space-y-3">
        {faqs.map((f, i) => (
          <div key={i} className="bg-card border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-muted transition-colors"
            >
              <span className="font-medium text-foreground text-sm">{f.q}</span>
              <ChevronDown size={18} className={`text-muted-foreground transition-transform ${open === i ? "rotate-180" : ""}`} />
            </button>
            {open === i && (
              <div className="px-4 pb-4 text-sm text-muted-foreground leading-relaxed border-t border-border pt-3">
                {f.a}
              </div>
            )}
          </div>
        ))}
      </section>
    </PageLayout>
  );
}
