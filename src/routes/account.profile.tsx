import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/account/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  const [user, setUser] = useState<{ name?: string; phone?: string; email?: string }>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem("sg_user") ?? localStorage.getItem("gb_user");
      if (raw) setUser(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const next = {
      name: String(fd.get("name") || ""),
      phone: String(fd.get("phone") || ""),
      email: String(fd.get("email") || ""),
    };
    setUser(next);
    if (typeof window !== "undefined") localStorage.setItem("sg_user", JSON.stringify(next));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h2 className="text-lg font-bold text-foreground mb-4">Profile</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Full Name</label>
          <input name="name" defaultValue={user.name} className="w-full border border-border rounded-md px-3 py-2 text-sm bg-background focus:border-primary focus:outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Phone</label>
          <input name="phone" type="tel" defaultValue={user.phone} className="w-full border border-border rounded-md px-3 py-2 text-sm bg-background focus:border-primary focus:outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Email</label>
          <input name="email" type="email" defaultValue={user.email} className="w-full border border-border rounded-md px-3 py-2 text-sm bg-background focus:border-primary focus:outline-none" />
        </div>
        <div className="flex items-center gap-3">
          <button type="submit" className="bg-primary text-primary-foreground px-5 py-2 rounded-md font-medium hover:bg-primary/90">
            Save Changes
          </button>
          {saved && <span className="text-sm text-success">✓ Saved</span>}
        </div>
      </form>
    </div>
  );
}
