import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { getBlogPost } from "@/lib/content";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getBlogPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    if (!post) return { meta: [{ title: "Blog — GhorerBazar" }] };
    return {
      meta: [
        { title: `${post.title} — GhorerBazar Blog` },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:image", content: post.image },
        { name: "twitter:image", content: post.image },
      ],
    };
  },
  component: BlogPostPage,
  notFoundComponent: () => (
    <PageLayout>
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-foreground">Post not found</h1>
        <Link to="/blog" className="mt-4 inline-block text-primary hover:underline">Back to Blog</Link>
      </div>
    </PageLayout>
  ),
});

function BlogPostPage() {
  const { post } = Route.useLoaderData();
  return (
    <PageLayout>
      <PageHero title={post.title} breadcrumbs={[{ label: "Blog", to: "/blog" }, { label: post.title }]} />
      <article className="mx-auto max-w-3xl px-4 py-8">
        <p className="text-sm text-muted-foreground">{post.date} · {post.author}</p>
        <div className="mt-4 aspect-video rounded-xl overflow-hidden bg-muted">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        </div>
        <div className="mt-6 text-foreground leading-relaxed space-y-4">
          <p className="text-lg font-medium">{post.excerpt}</p>
          <p>{post.body}</p>
        </div>
        <div className="mt-10 pt-6 border-t border-border">
          <Link to="/blog" className="text-primary font-medium hover:underline">← Back to all posts</Link>
        </div>
      </article>
    </PageLayout>
  );
}
