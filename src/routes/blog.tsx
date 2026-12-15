import { createFileRoute, Link } from "@tanstack/react-router";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { blogPosts } from "@/lib/content";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — GhorerBazar" },
      { name: "description", content: "Tips, recipes, and stories about authentic food and healthy living." },
      { property: "og:title", content: "Blog — GhorerBazar" },
      { property: "og:description", content: "Tips, recipes, and stories about food." },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <PageLayout>
      <PageHero title="Blog" breadcrumbs={[{ label: "Blog" }]} />
      <section className="mx-auto max-w-7xl px-4 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {blogPosts.map((p) => (
          <Link
            key={p.slug}
            to="/blog/$slug"
            params={{ slug: p.slug }}
            className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-md hover:border-primary transition-all group"
          >
            <div className="aspect-video bg-muted overflow-hidden">
              <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
            </div>
            <div className="p-4">
              <p className="text-xs text-muted-foreground">{p.date} · {p.author}</p>
              <h2 className="mt-2 font-bold text-foreground line-clamp-2">{p.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{p.excerpt}</p>
              <span className="mt-3 inline-block text-sm text-primary font-medium">Read more →</span>
            </div>
          </Link>
        ))}
      </section>
    </PageLayout>
  );
}
