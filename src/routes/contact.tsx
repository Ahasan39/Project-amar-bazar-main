import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — SaudaGhor" },
      { name: "description", content: "Get in touch with the SaudaGhor team. We're here to help." },
      { property: "og:title", content: "Contact Us — SaudaGhor" },
      { property: "og:description", content: "Get in touch with the SaudaGhor team." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <PageLayout>
      <PageHero title="Contact Us" breadcrumbs={[{ label: "Contact" }]} />
      <section className="mx-auto max-w-6xl px-4 py-10 grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8">
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-foreground">Get in Touch</h2>
          <p className="text-sm text-muted-foreground">We'd love to hear from you. Fill out the form or reach us directly.</p>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="text-primary mt-0.5" size={18} />
              <div>
                <p className="font-medium text-foreground text-sm">Address</p>
                <p className="text-sm text-muted-foreground">Dhaka, Bangladesh</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="text-primary mt-0.5" size={18} />
              <div>
                <p className="font-medium text-foreground text-sm">Phone</p>
                <a
                  href="tel:+8801820007128"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  +880 1820-007128
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="text-primary mt-0.5" size={18} />
              <div>
                <p className="font-medium text-foreground text-sm">Email</p>
                <a
                  href="mailto:info@saudaghor.com"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  info@saudaghor.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            (e.currentTarget as HTMLFormElement).reset();
            setTimeout(() => setSent(false), 4000);
          }}
          className="bg-card border border-border rounded-xl p-6 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Name *</label>
              <input required className="w-full border border-border rounded-md px-3 py-2 text-sm bg-background focus:border-primary focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Phone *</label>
              <input required type="tel" className="w-full border border-border rounded-md px-3 py-2 text-sm bg-background focus:border-primary focus:outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Email</label>
            <input type="email" className="w-full border border-border rounded-md px-3 py-2 text-sm bg-background focus:border-primary focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Subject</label>
            <input className="w-full border border-border rounded-md px-3 py-2 text-sm bg-background focus:border-primary focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Message *</label>
            <textarea required rows={5} className="w-full border border-border rounded-md px-3 py-2 text-sm bg-background focus:border-primary focus:outline-none" />
          </div>
          <div className="flex items-center gap-3">
            <button type="submit" className="bg-primary text-primary-foreground rounded-md px-6 py-2.5 font-semibold hover:bg-primary/90">
              Send Message
            </button>
            {sent && <span className="text-sm text-success">✓ Message sent!</span>}
          </div>
        </form>
      </section>
    </PageLayout>
  );
}
