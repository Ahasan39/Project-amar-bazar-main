import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, LogOut } from "lucide-react";
import { isValidBdPhone, useAuth } from "@/lib/auth";

export const Route = createFileRoute("/account/login")({
  head: () => ({
    meta: [
      { title: "Sign In — SaudaGhor" },
      { name: "description", content: "Sign in to your SaudaGhor account." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated, signIn, signOut } = useAuth();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  if (isAuthenticated && user) {
    return (
      <div className="bg-card border border-border rounded-xl p-6 sm:p-8 max-w-md mx-auto text-center">
        <CheckCircle2 className="mx-auto text-success" size={40} />
        <h2 className="mt-3 text-lg font-bold text-foreground">You&apos;re signed in</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Signed in as <span className="font-medium text-foreground">{user.name}</span> (
          {user.phone})
        </p>
        <div className="mt-5 flex items-center justify-center gap-3 flex-wrap">
          <Link
            to="/account"
            className="rounded-md bg-primary text-primary-foreground px-5 py-2 text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            Go to Dashboard
          </Link>
          <button
            type="button"
            onClick={signOut}
            className="inline-flex items-center gap-1.5 rounded-md border border-border px-4 py-2 text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
          >
            <LogOut size={14} aria-hidden="true" />
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = phone.trim();
    if (!cleaned || !isValidBdPhone(cleaned)) {
      setError("Please enter a valid Bangladesh mobile number (e.g. +880 1820-007128).");
      return;
    }
    if (password.trim().length < 4) {
      setError("Please enter your password (at least 4 characters).");
      return;
    }
    setError(null);
    signIn({ phone: cleaned });
    navigate({ to: "/account" });
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 sm:p-8 max-w-md mx-auto">
      <h2 className="text-lg font-bold text-foreground">Sign In to SaudaGhor</h2>
      <p className="mt-1 text-xs text-muted-foreground">
        Access your orders, saved addresses, and profile.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <label htmlFor="login-phone" className="block text-sm font-medium text-foreground mb-1">
            Phone Number
          </label>
          <input
            id="login-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+880 18XX-XXXXXX"
            required
            className="w-full border border-border rounded-md px-3 py-2.5 text-sm bg-background focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="login-password"
            className="block text-sm font-medium text-foreground mb-1"
          >
            Password
          </label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            className="w-full border border-border rounded-md px-3 py-2.5 text-sm bg-background focus:border-primary focus:outline-none"
          />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <button
          type="submit"
          className="w-full bg-primary text-primary-foreground rounded-md py-2.5 text-sm font-semibold hover:bg-primary/90 transition-colors"
        >
          Sign In
        </button>
      </form>

      <p className="mt-4 text-sm text-center text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link to="/account/register" className="text-primary font-medium hover:underline">
          Create account
        </Link>
      </p>
    </div>
  );
}
