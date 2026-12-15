import { createFileRoute } from "@tanstack/react-router";
import { Award, Truck, Users, Leaf } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — GhorerBazar" },
      { name: "description", content: "Learn about GhorerBazar's mission to deliver authentic, pure, and organic food across Bangladesh." },
      { property: "og:title", content: "About Us — GhorerBazar" },
      { property: "og:description", content: "Authentic, pure, and organic food delivered nationwide." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageLayout>
      <PageHero title="About GhorerBazar" breadcrumbs={[{ label: "About" }]} />
      <section className="mx-auto max-w-4xl px-4 py-10">
        <p className="text-foreground leading-relaxed">
          GhorerBazar is Bangladesh's trusted online grocery store, dedicated to bringing pure, authentic, and organic food products directly to your doorstep. Founded with a simple mission — to make quality groceries accessible to every household — we work directly with farmers, beekeepers, and trusted producers across the country.
        </p>
        <p className="mt-4 text-foreground leading-relaxed">
          From the pristine forests of the Sundarbans to the date palms of Saudi Arabia, every product we sell is carefully sourced, rigorously tested, and hygienically packed. We believe that what your family eats matters, and we're committed to providing only the very best.
        </p>

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Award, label: "100% Authentic", desc: "No adulteration, ever." },
            { icon: Truck, label: "Nationwide Delivery", desc: "All 64 districts." },
            { icon: Users, label: "50,000+ Customers", desc: "And growing every day." },
            { icon: Leaf, label: "Pure & Natural", desc: "Sourced responsibly." },
          ].map((s) => (
            <div key={s.label} className="bg-card border border-border rounded-xl p-4 text-center">
              <s.icon className="mx-auto text-primary" size={28} />
              <p className="mt-2 font-semibold text-foreground text-sm">{s.label}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-10 text-xl font-bold text-foreground">Our Mission</h2>
        <p className="mt-2 text-foreground leading-relaxed">
          To make pure, healthy, and authentic food accessible and affordable for every Bangladeshi family — without compromise.
        </p>

        <h2 className="mt-8 text-xl font-bold text-foreground">Our Vision</h2>
        <p className="mt-2 text-foreground leading-relaxed">
          To become the most trusted name in online grocery shopping across South Asia, known for unwavering quality, transparency, and customer care.
        </p>
      </section>
    </PageLayout>
  );
}
