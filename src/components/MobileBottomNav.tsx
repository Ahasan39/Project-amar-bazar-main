import { Link } from "@tanstack/react-router";
import { Home, LayoutGrid, ShoppingBag, Search, User } from "lucide-react";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/lib/auth";

export function MobileBottomNav() {
  const { count, pulseTick } = useCart();
  const { isAuthenticated } = useAuth();

  return (
    <nav
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-primary text-primary-foreground shadow-[0_-4px_12px_rgba(0,0,0,0.08)]"
    >
      <ul className="grid grid-cols-5 items-end h-16">
        <li>
          <Link to="/" className="flex flex-col items-center justify-center h-full gap-0.5">
            <Home size={20} />
            <span className="text-[10px] font-bold tracking-wide">HOME</span>
          </Link>
        </li>
        <li>
          <Link to="/shop" className="flex flex-col items-center justify-center h-full gap-0.5">
            <LayoutGrid size={20} />
            <span className="text-[10px] font-bold tracking-wide">MENU</span>
          </Link>
        </li>
        <li className="relative -mt-6">
          <Link
            to="/cart"
            data-cart-target="mobile-cart"
            aria-label={`Cart, ${count} items`}
            className="mx-auto w-16 h-16 rounded-full bg-primary border-4 border-card flex flex-col items-center justify-center gap-0.5 shadow-md"
          >
            <div
              key={pulseTick}
              className={`flex flex-col items-center justify-center gap-0.5 ${
                pulseTick > 0 ? "animate-cart-mobile-bounce" : ""
              }`}
            >
              <div className="relative">
                <ShoppingBag size={20} />
                <span
                  aria-hidden="true"
                  className={`absolute -top-2 -right-2 bg-success text-success-foreground text-[9px] min-w-[16px] h-4 px-0.5 rounded-full flex items-center justify-center font-bold tabular-nums ${
                    pulseTick > 0 ? "animate-cart-badge-pop" : ""
                  }`}
                >
                  {count}
                </span>
              </div>
              <span className="text-[9px] font-bold tracking-wide">CART</span>
            </div>
          </Link>
        </li>
        <li>
          <Link to="/search" className="flex flex-col items-center justify-center h-full gap-0.5">
            <Search size={20} />
            <span className="text-[10px] font-bold tracking-wide">SEARCH</span>
          </Link>
        </li>
        <li>
          <Link to={isAuthenticated ? "/account" : "/account/login"} className="flex flex-col items-center justify-center h-full gap-0.5">
            <User size={20} />
            <span className="text-[10px] font-bold tracking-wide">ACCOUNT</span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
