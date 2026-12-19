import { createFileRoute, Link, Outlet, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { User, Package, Heart, MapPin, LogOut } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "My Account — SaudaGhor" },
      { name: "description", content: "Manage your orders, wishlist and profile." },
    ],
  }),
  component: AccountLayout,
});

function AccountLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState<{ name?: string; phone?: string } | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem("sg_user") ?? localStorage.getItem("gb_user");
      if (raw) {
        setUser(JSON.parse(raw));
        if (!localStorage.getItem("sg_user")) localStorage.setItem("sg_user", raw);
      }
    } catch {
      // ignore
    }
  }, []);

  const isExact = location.pathname === "/account" || location.pathname === "/account/";

  const links = [
    { to: "/account" as const, label: "Dashboard", icon: User, exact: true },
    { to: "/account/orders" as const, label: "My Orders", icon: Package },
    { to: "/account/wishlist" as const, label: "Wishlist", icon: Heart },
    { to: "/account/addresses" as const, label: "Addresses", icon: MapPin },
    { to: "/account/profile" as const, label: "Profile", icon: User },
  ];

  const logout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("sg_user");
      localStorage.removeItem("gb_user");
    }
    navigate({ to: "/" });
  };

  return (
    <PageLayout>
      <PageHero title="My Account" breadcrumbs={[{ label: "Account" }]} />
      <section className="mx-auto max-w-7xl px-4 py-6 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
        <aside className="bg-card border border-border rounded-xl p-4 h-fit">
          <div className="flex items-center gap-3 pb-3 border-b border-border">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
              {(user?.name?.[0] ?? "G").toUpperCase()}
            </div>
            <div>
              <p className="font-semibold text-foreground text-sm">{user?.name ?? "Guest"}</p>
              <p className="text-xs text-muted-foreground">{user?.phone ?? "Not signed in"}</p>
            </div>
          </div>
          <nav className="mt-3 space-y-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={l.exact ? { exact: true } : undefined}
                activeProps={{ className: "bg-primary/10 text-primary font-medium" }}
                className="flex items-center gap-2 px-3 py-2 rounded-md text-sm text-foreground hover:bg-muted"
              >
                <l.icon size={16} />
                {l.label}
              </Link>
            ))}
            <button onClick={logout} className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm text-destructive hover:bg-destructive/10">
              <LogOut size={16} />
              Logout
            </button>
          </nav>
        </aside>

        <div>
          {isExact ? <AccountDashboard user={user} /> : <Outlet />}
        </div>
      </section>
    </PageLayout>
  );
}

function AccountDashboard({ user }: { user: { name?: string; phone?: string } | null }) {
  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h2 className="text-lg font-bold text-foreground">Welcome back{user?.name ? `, ${user.name}` : ""}!</h2>
      <p className="mt-1 text-sm text-muted-foreground">From here you can manage orders, wishlist, addresses and profile.</p>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Link to="/account/orders" className="bg-muted rounded-lg p-4 hover:bg-primary/5 transition-colors">
          <Package className="text-primary" size={22} />
          <p className="mt-2 font-semibold text-foreground">My Orders</p>
          <p className="text-xs text-muted-foreground">Track and view past orders</p>
        </Link>
        <Link to="/account/wishlist" className="bg-muted rounded-lg p-4 hover:bg-primary/5 transition-colors">
          <Heart className="text-primary" size={22} />
          <p className="mt-2 font-semibold text-foreground">Wishlist</p>
          <p className="text-xs text-muted-foreground">Items you've saved</p>
        </Link>
        <Link to="/account/addresses" className="bg-muted rounded-lg p-4 hover:bg-primary/5 transition-colors">
          <MapPin className="text-primary" size={22} />
          <p className="mt-2 font-semibold text-foreground">Addresses</p>
          <p className="text-xs text-muted-foreground">Manage delivery locations</p>
        </Link>
      </div>
    </div>
  );
}
