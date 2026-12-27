import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AccountAuthGate } from "@/components/AccountAuthGate";
import { isValidBdPhone, useAuth } from "@/lib/auth";

export const Route = createFileRoute("/account/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  const { user, isAuthenticated, updateProfile } = useAuth();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!user) return;
    setName(user.name ?? "");
    setPhone(user.phone ?? "");
    setEmail(user.email ?? "");
  }, [user]);

  if (!isAuthenticated) {
    return (
      <AccountAuthGate
        title="Sign in to edit your profile"
        description="Update your name, mobile number, and email preferences after signing in to your SaudaGhor account."
      />
    );
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Full name is required.");
      return;
    }
    if (!isValidBdPhone(phone.trim())) {
      setError("Please enter a valid Bangladesh mobile number (e.g. +880 1820-007128).");
      return;
    }
    setError(null);
    updateProfile({ name, phone, email: email || undefined });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h2 className="text-lg font-bold text-foreground mb-4">Profile</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <div>
          <label htmlFor="profile-name" className="block text-sm font-medium text-foreground mb-1">
            Full Name
          </label>
          <input
            id="profile-name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full border border-border rounded-md px-3 py-2 text-sm bg-background focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="profile-phone" className="block text-sm font-medium text-foreground mb-1">
            Phone
          </label>
          <input
            id="profile-phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+880 18XX-XXXXXX"
            required
            className="w-full border border-border rounded-md px-3 py-2 text-sm bg-background focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="profile-email" className="block text-sm font-medium text-foreground mb-1">
            Email (optional)
          </label>
          <input
            id="profile-email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-border rounded-md px-3 py-2 text-sm bg-background focus:border-primary focus:outline-none"
          />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="bg-primary text-primary-foreground px-5 py-2 rounded-md text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            Save Changes
          </button>
          {saved && <span className="text-sm text-success">✓ Saved</span>}
        </div>
      </form>
    </div>
  );
}
