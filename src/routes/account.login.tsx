import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/account/login")({
  head: () => ({
    meta: [
      { title: "Sign In — GhorerBazar" },
      { name: "description", content: "Sign in to your GhorerBazar account." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const phone = String(fd.get("phone") || "").trim();
    if (!phone) {
      setError("Please enter your phone number.");
      return;
    }
    if (typeof window !== "undefined") {
      localStorage.setItem("gb_user", JSON.stringify({ phone, name: "Customer" }));
    }
    navigate({ to: "/account" });
  };

  return (
    <PageLayout>
      <PageHero title="Sign In" breadcrumbs={[{ label: "Account" }]} />
      <section className="mx-auto max-w-md px-4 py-10">
        <div className="bg-card border border-border rounded-xl p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Phone Number</label>
              <input name="phone" type="tel" placeholder="+880 1XXX-XXXXXX" required className="w-full border border-border rounded-md px-3 py-2.5 text-sm bg-background focus:border-primary focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Password</label>
              <input name="password" type="password" placeholder="••••••••" required className="w-full border border-border rounded-md px-3 py-2.5 text-sm bg-background focus:border-primary focus:outline-none" />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <button type="submit" className="w-full bg-primary text-primary-foreground rounded-md py-2.5 font-semibold hover:bg-primary/90">
              Sign In
            </button>
          </form>
          <p className="mt-4 text-sm text-center text-muted-foreground">
            Don't have an account?{" "}
            <Link to="/account/register" className="text-primary font-medium hover:underline">Sign up</Link>
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
