import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, LogOut } from "lucide-react";
import { isValidBdPhone, useAuth } from "@/lib/auth";

export const Route = createFileRoute("/account/register")({
  head: () => ({
    meta: [
      { title: "Sign Up — SaudaGhor" },
      { name: "description", content: "Create your free SaudaGhor account." },
    ],
  }),
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated, signUp, signOut } = useAuth();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  if (isAuthenticated && user) {
    return (
      <div className="bg-card border border-border rounded-xl p-6 sm:p-8 max-w-md mx-auto text-center">
        <CheckCircle2 className="mx-auto text-success" size={40} />
        <h2 className="mt-3 text-lg font-bold text-foreground">Account Active</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          You&apos;re signed in as <span className="font-medium text-foreground">{user.name}</span>.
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
    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!isValidBdPhone(phone.trim())) {
      setError("Please enter a valid Bangladesh mobile number (e.g. +880 1820-007128).");
      return;
    }
    if (password.trim().length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setError(null);
    signUp({ name, phone, email: email || undefined });
    navigate({ to: "/account" });
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 sm:p-8 max-w-md mx-auto">
      <h2 className="text-lg font-bold text-foreground">Create Your SaudaGhor Account</h2>
      <p className="mt-1 text-xs text-muted-foreground">
        Save delivery addresses and track orders faster.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <label htmlFor="reg-name" className="block text-sm font-medium text-foreground mb-1">
            Full Name
          </label>
          <input
            id="reg-name"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full border border-border rounded-md px-3 py-2.5 text-sm bg-background focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="reg-phone" className="block text-sm font-medium text-foreground mb-1">
            Phone Number
          </label>
          <input
            id="reg-phone"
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
          <label htmlFor="reg-email" className="block text-sm font-medium text-foreground mb-1">
            Email (optional)
          </label>
          <input
            id="reg-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-border rounded-md px-3 py-2.5 text-sm bg-background focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="reg-password" className="block text-sm font-medium text-foreground mb-1">
            Password
          </label>
          <input
            id="reg-password"
            name="password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="w-full border border-border rounded-md px-3 py-2.5 text-sm bg-background focus:border-primary focus:outline-none"
          />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <button
          type="submit"
          className="w-full bg-primary text-primary-foreground rounded-md py-2.5 text-sm font-semibold hover:bg-primary/90 transition-colors"
        >
          Create Account
        </button>
      </form>

      <p className="mt-4 text-sm text-center text-muted-foreground">
        Already registered?{" "}
        <Link to="/account/login" className="text-primary font-medium hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
