import { createFileRoute, Link, Outlet, useLocation, useNavigate } from "@tanstack/react-router";
import {
  Heart,
  Lock,
  LogIn,
  LogOut,
  MapPin,
  Package,
  Phone,
  ShoppingBag,
  User,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { useAuth } from "@/lib/auth";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "My Account — SaudaGhor" },
      {
        name: "description",
        content: "Manage your SaudaGhor orders, wishlist, addresses, and profile.",
      },
    ],
  }),
  component: AccountLayout,
});

function getAccountMeta(pathname: string): { title: string; subLabel?: string } {
  const clean = pathname.replace(/\/+$/, "");
  if (clean.endsWith("/account/login")) return { title: "Sign In", subLabel: "Sign In" };
  if (clean.endsWith("/account/register"))
    return { title: "Create Account", subLabel: "Create Account" };
  if (clean.endsWith("/account/orders")) return { title: "My Orders", subLabel: "My Orders" };
  if (clean.endsWith("/account/wishlist")) return { title: "Wishlist", subLabel: "Wishlist" };
  if (clean.endsWith("/account/addresses")) return { title: "Addresses", subLabel: "Addresses" };
  if (clean.endsWith("/account/profile")) return { title: "Profile", subLabel: "Profile" };
  return { title: "My Account" };
}

function AccountLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, orders, addresses, signOut } = useAuth();
  const { wishlist, count: cartCount } = useCart();

  const cleanPath = location.pathname.replace(/\/+$/, "");
  const isExact = cleanPath.endsWith("/account");
  const { title, subLabel } = getAccountMeta(location.pathname);

  const breadcrumbs = subLabel
    ? [{ label: "Account", to: "/account" }, { label: subLabel }]
    : [{ label: "Account" }];

  const handleLogout = () => {
    signOut();
    navigate({ to: "/account/login" });
  };

  interface AccountNavItem {
    to:
      | "/account"
      | "/account/login"
      | "/account/register"
      | "/account/orders"
      | "/account/wishlist"
      | "/account/addresses"
      | "/account/profile";
    label: string;
    icon: LucideIcon;
    exact?: boolean;
    badge?: number;
    locked?: boolean;
  }

  const navLinks: AccountNavItem[] = isAuthenticated
    ? [
        { to: "/account", label: "Dashboard", icon: User, exact: true },
        {
          to: "/account/orders",
          label: "My Orders",
          icon: Package,
          badge: orders.length > 0 ? orders.length : undefined,
        },
        {
          to: "/account/wishlist",
          label: "Wishlist",
          icon: Heart,
          badge: wishlist.length > 0 ? wishlist.length : undefined,
        },
        {
          to: "/account/addresses",
          label: "Addresses",
          icon: MapPin,
          badge: addresses.length > 0 ? addresses.length : undefined,
        },
        { to: "/account/profile", label: "Profile", icon: User },
      ]
    : [
        { to: "/account/login", label: "Sign In", icon: LogIn },
        { to: "/account/register", label: "Create Account", icon: UserPlus },
        {
          to: "/account/wishlist",
          label: "Wishlist",
          icon: Heart,
          badge: wishlist.length > 0 ? wishlist.length : undefined,
        },
        { to: "/account/orders", label: "My Orders", icon: Package, locked: true },
        { to: "/account/addresses", label: "Addresses", icon: MapPin, locked: true },
        { to: "/account/profile", label: "Profile", icon: User, locked: true },
      ];

  return (
    <PageLayout>
      <PageHero title={title} breadcrumbs={breadcrumbs} />
      <section className="mx-auto max-w-7xl px-4 lg:pr-24 xl:pr-4 py-6 grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-6">
        <aside className="bg-card border border-border rounded-xl p-4 h-fit">
          <div className="flex items-center gap-3 pb-3 border-b border-border">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold flex-shrink-0">
              {(user?.name?.[0] ?? "G").toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-foreground text-sm truncate">
                {user?.name ?? "Guest"}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {user?.phone || "Not signed in"}
              </p>
            </div>
          </div>

          <nav aria-label="Account navigation" className="mt-3 space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={item.exact ? { exact: true } : undefined}
                activeProps={{ className: "bg-primary/10 text-primary font-medium" }}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-md text-sm text-foreground hover:bg-muted transition-colors"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <item.icon size={16} className="flex-shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span className="rounded-full bg-primary/10 text-primary text-[11px] font-semibold px-2 py-0.5 tabular-nums">
                    {item.badge}
                  </span>
                )}
                {"locked" in item && item.locked && (
                  <Lock
                    size={13}
                    className="text-muted-foreground/70 flex-shrink-0"
                    aria-hidden="true"
                  />
                )}
              </Link>
            ))}

            {isAuthenticated && (
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm text-destructive hover:bg-destructive/10 transition-colors mt-2"
              >
                <LogOut size={16} aria-hidden="true" />
                Logout
              </button>
            )}
          </nav>

          <div className="mt-4 pt-3 border-t border-border text-xs text-muted-foreground">
            <p className="font-medium text-foreground">Need help?</p>
            <a
              href="tel:+8801820007128"
              className="mt-1 inline-flex items-center gap-1.5 text-primary hover:underline"
            >
              <Phone size={12} aria-hidden="true" />
              +880 1820-007128
            </a>
          </div>
        </aside>

        <div className="min-w-0">
          {isExact ? (
            <AccountDashboard
              isAuthenticated={isAuthenticated}
              userName={user?.name}
              orderCount={orders.length}
              wishlistCount={wishlist.length}
              addressCount={addresses.length}
              cartCount={cartCount}
            />
          ) : (
            <Outlet />
          )}
        </div>
      </section>
    </PageLayout>
  );
}

interface AccountDashboardProps {
  isAuthenticated: boolean;
  userName?: string;
  orderCount: number;
  wishlistCount: number;
  addressCount: number;
  cartCount: number;
}

function AccountDashboard({
  isAuthenticated,
  userName,
  orderCount,
  wishlistCount,
  addressCount,
  cartCount,
}: AccountDashboardProps) {
  if (!isAuthenticated) {
    return (
      <div className="bg-card border border-border rounded-xl p-6 sm:p-8">
        <h2 className="text-lg sm:text-xl font-bold text-foreground">Welcome to SaudaGhor</h2>
        <p className="mt-1.5 text-sm text-muted-foreground max-w-xl leading-relaxed">
          Sign in or create a free account to track your orders, save delivery addresses, and manage
          your profile. Your saved wishlist and cart items stay available right in this browser.
        </p>

        <div className="mt-5 flex items-center gap-3 flex-wrap">
          <Link
            to="/account/login"
            className="inline-flex items-center gap-1.5 rounded-md bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            <LogIn size={15} aria-hidden="true" />
            Sign In
          </Link>
          <Link
            to="/account/register"
            className="inline-flex items-center gap-1.5 rounded-md border border-border text-foreground px-5 py-2.5 text-sm font-semibold hover:border-primary hover:text-primary transition-colors"
          >
            <UserPlus size={15} aria-hidden="true" />
            Create Account
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Link
            to="/account/wishlist"
            className="bg-muted/70 border border-border/60 rounded-lg p-4 hover:border-primary/40 transition-colors"
          >
            <Heart className="text-primary" size={20} />
            <p className="mt-2 font-semibold text-foreground text-sm">Wishlist ({wishlistCount})</p>
            <p className="text-xs text-muted-foreground mt-0.5">Browse saved favorites</p>
          </Link>
          <Link
            to="/cart"
            className="bg-muted/70 border border-border/60 rounded-lg p-4 hover:border-primary/40 transition-colors"
          >
            <ShoppingBag className="text-primary" size={20} />
            <p className="mt-2 font-semibold text-foreground text-sm">Cart ({cartCount})</p>
            <p className="text-xs text-muted-foreground mt-0.5">Review items in your basket</p>
          </Link>
          <Link
            to="/track-order"
            className="bg-muted/70 border border-border/60 rounded-lg p-4 hover:border-primary/40 transition-colors"
          >
            <Package className="text-primary" size={20} />
            <p className="mt-2 font-semibold text-foreground text-sm">Track Order</p>
            <p className="text-xs text-muted-foreground mt-0.5">Check status with Order ID</p>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h2 className="text-lg sm:text-xl font-bold text-foreground">
        Welcome back{userName ? `, ${userName}` : ""}!
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        From your SaudaGhor dashboard you can review orders, saved wishlist items, addresses, and
        profile details.
      </p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Link
          to="/account/orders"
          className="bg-muted/70 border border-border/60 rounded-lg p-4 hover:border-primary/40 transition-colors"
        >
          <div className="flex items-center justify-between">
            <Package className="text-primary" size={22} />
            <span className="text-lg font-bold text-foreground tabular-nums">{orderCount}</span>
          </div>
          <p className="mt-2 font-semibold text-foreground text-sm">My Orders</p>
          <p className="text-xs text-muted-foreground">Track and view past orders</p>
        </Link>

        <Link
          to="/account/wishlist"
          className="bg-muted/70 border border-border/60 rounded-lg p-4 hover:border-primary/40 transition-colors"
        >
          <div className="flex items-center justify-between">
            <Heart className="text-primary" size={22} />
            <span className="text-lg font-bold text-foreground tabular-nums">{wishlistCount}</span>
          </div>
          <p className="mt-2 font-semibold text-foreground text-sm">Wishlist</p>
          <p className="text-xs text-muted-foreground">Items you&apos;ve saved</p>
        </Link>

        <Link
          to="/account/addresses"
          className="bg-muted/70 border border-border/60 rounded-lg p-4 hover:border-primary/40 transition-colors"
        >
          <div className="flex items-center justify-between">
            <MapPin className="text-primary" size={22} />
            <span className="text-lg font-bold text-foreground tabular-nums">{addressCount}</span>
          </div>
          <p className="mt-2 font-semibold text-foreground text-sm">Addresses</p>
          <p className="text-xs text-muted-foreground">Manage delivery locations</p>
        </Link>
      </div>
    </div>
  );
}
