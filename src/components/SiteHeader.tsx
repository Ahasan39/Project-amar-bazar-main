import { useState, useEffect } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Search,
  User,
  Heart,
  ShoppingCart,
  MapPin,
  Menu,
  ChevronDown,
  X,
  AlignRight,
} from "lucide-react";
import { navCategories } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/lib/auth";
import logo from "@/assets/logo.png";

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [hideMobileHeader, setHideMobileHeader] = useState(false);
  const navigate = useNavigate();
  const { count, pulseTick } = useCart();
  const { isAuthenticated, user } = useAuth();
  const accountTo = isAuthenticated ? "/account" : "/account/login";

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastY && currentY > 64) {
        setHideMobileHeader(true);
      } else {
        setHideMobileHeader(false);
      }
      lastY = currentY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate({ to: "/search", search: { q: searchQuery.trim() } });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-card shadow-sm transition-transform duration-300 ${
        hideMobileHeader ? "-translate-y-full lg:translate-y-0" : "translate-y-0"
      }`}
    >
      {/* ===== Mobile Header ===== */}
      <div className="lg:hidden h-14">
        <div className="flex items-center justify-between px-4 h-14">
          <button
            className="text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <AlignRight size={26} />}
          </button>

          <Link to="/" className="flex items-center" aria-label="SaudaGhor — Home">
            <img
              src={logo}
              alt="SaudaGhor logo"
              width={105}
              height={36}
              decoding="async"
              fetchPriority="high"
              className="h-9 w-auto"
            />
          </Link>

          <div className="flex items-center gap-3 text-foreground">
            <Link to="/track-order" aria-label="Track Order">
              <MapPin size={20} />
            </Link>
            <Link to={accountTo} aria-label={isAuthenticated ? "My Account" : "Sign In"}>
              <User size={20} />
            </Link>
            <Link to="/account/wishlist" aria-label="Wishlist">
              <Heart size={20} />
            </Link>
            <Link
              to="/cart"
              aria-label={`Cart, ${count} items`}
              data-cart-target="header-cart"
              className="relative"
            >
              <ShoppingCart size={20} />
              <span
                key={pulseTick}
                aria-hidden="true"
                className={`absolute -top-1.5 -right-1.5 bg-primary text-primary-foreground text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold tabular-nums ${
                  pulseTick > 0 ? "animate-cart-badge-pop" : ""
                }`}
              >
                {count}
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* ===== Desktop Header ===== */}
      <div className="hidden lg:block mx-auto max-w-7xl px-4">
        <div className="flex h-20 items-center gap-6">
          <Link to="/" className="flex-shrink-0" aria-label="SaudaGhor — Home">
            <img
              src={logo}
              alt="SaudaGhor logo"
              width={140}
              height={48}
              decoding="async"
              fetchPriority="high"
              className="h-12 w-auto"
            />
          </Link>

          <form onSubmit={handleSearch} className="flex-1 max-w-xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search in..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-border bg-card px-5 py-2.5 pr-12 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button
                type="submit"
                aria-label="Search"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-primary"
              >
                <Search size={18} />
              </button>
            </div>
          </form>

          <div className="flex items-center gap-5 ml-auto">
            <Link
              to="/track-order"
              className="flex flex-col items-center text-foreground hover:text-primary transition-colors"
            >
              <MapPin size={22} />
              <span className="text-[11px] mt-0.5 text-primary font-medium">Track Order</span>
            </Link>
            <Link
              to={accountTo}
              className="flex flex-col items-center text-foreground hover:text-primary transition-colors"
            >
              <User size={22} />
              <span className="text-[11px] mt-0.5 text-primary font-medium">
                {isAuthenticated ? (user?.name?.split(" ")[0] ?? "Account") : "Sign In"}
              </span>
            </Link>
            <Link
              to="/account/wishlist"
              className="flex flex-col items-center text-foreground hover:text-primary transition-colors"
            >
              <Heart size={22} />
              <span className="text-[11px] mt-0.5 text-primary font-medium">Wishlist</span>
            </Link>
            <Link
              to="/cart"
              data-cart-target="header-cart"
              className="flex flex-col items-center text-foreground hover:text-primary transition-colors relative"
            >
              <div className="relative">
                <ShoppingCart size={22} />
                <span
                  key={pulseTick}
                  className={`absolute -top-2 -right-2 bg-primary text-primary-foreground text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold tabular-nums ${
                    pulseTick > 0 ? "animate-cart-badge-pop" : ""
                  }`}
                >
                  {count}
                </span>
              </div>
              <span className="text-[11px] mt-0.5 text-primary font-medium">Cart</span>
            </Link>
            <Link
              to="/shop"
              className="flex flex-col items-center text-foreground hover:text-primary transition-colors"
            >
              <Menu size={22} />
              <span className="text-[11px] mt-0.5 text-primary font-medium">Shop</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Category Navigation (desktop) */}
      <nav className="bg-[oklch(0.18_0.02_160)] text-card hidden lg:block">
        <div className="mx-auto max-w-7xl px-4">
          <ul className="flex items-center gap-0 overflow-x-auto whitespace-nowrap">
            {navCategories.map((cat) => (
              <li key={cat.slug} className="group relative">
                <Link
                  to="/collections/$slug"
                  params={{ slug: cat.slug }}
                  className="flex items-center gap-1 px-3 py-3 text-sm font-medium text-card hover:bg-primary transition-colors"
                >
                  {cat.name}
                  {cat.children.length > 0 && <ChevronDown size={14} />}
                </Link>
                {cat.children.length > 0 && (
                  <div className="absolute left-0 top-full z-50 hidden w-48 rounded-b-md bg-card shadow-lg group-hover:block">
                    {cat.children.map((child) => (
                      <Link
                        key={child}
                        to="/collections/$slug"
                        params={{ slug: cat.slug }}
                        className="block px-4 py-2 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors"
                      >
                        {child}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-card">
          <div className="px-4 py-2 space-y-1">
            {navCategories.map((cat) => (
              <Link
                key={cat.slug}
                to="/collections/$slug"
                params={{ slug: cat.slug }}
                className="block py-2 text-sm text-foreground hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
