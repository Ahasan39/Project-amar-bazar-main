import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/account/register")({
  head: () => ({
    meta: [
      { title: "Sign Up — GhorerBazar" },
      { name: "description", content: "Create your free GhorerBazar account." },
    ],
  }),
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "");
    const phone = String(fd.get("phone") || "");
    if (typeof window !== "undefined") {
      localStorage.setItem("gb_user", JSON.stringify({ name, phone }));
    }
    navigate({ to: "/account" });
  };

  return (
    <PageLayout>
      <PageHero title="Create Account" breadcrumbs={[{ label: "Account" }]} />
      <section className="mx-auto max-w-md px-4 py-10">
        <div className="bg-card border border-border rounded-xl p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Full Name</label>
              <input name="name" required className="w-full border border-border rounded-md px-3 py-2.5 text-sm bg-background focus:border-primary focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Phone Number</label>
              <input name="phone" type="tel" required className="w-full border border-border rounded-md px-3 py-2.5 text-sm bg-background focus:border-primary focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Email (optional)</label>
              <input name="email" type="email" className="w-full border border-border rounded-md px-3 py-2.5 text-sm bg-background focus:border-primary focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Password</label>
              <input name="password" type="password" required minLength={6} className="w-full border border-border rounded-md px-3 py-2.5 text-sm bg-background focus:border-primary focus:outline-none" />
            </div>
            <button type="submit" className="w-full bg-primary text-primary-foreground rounded-md py-2.5 font-semibold hover:bg-primary/90">
              Create Account
            </button>
          </form>
          <p className="mt-4 text-sm text-center text-muted-foreground">
            Already registered?{" "}
            <Link to="/account/login" className="text-primary font-medium hover:underline">Sign in</Link>
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
