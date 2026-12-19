import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { allProducts, type CatalogProduct } from "./products";
import { CartFlyOverlay, type CartFlight } from "@/components/CartFlyOverlay";

export interface CartItem {
  slug: string;
  qty: number;
}

export interface FlyToCartOptions {
  imageSrc: string;
  productName: string;
  sourceEl?: HTMLElement | null;
}

interface CartContextValue {
  items: CartItem[];
  wishlist: string[];
  count: number;
  subtotal: number;
  totalSavings: number;
  detailedItems: Array<{ product: CatalogProduct; qty: number }>;
  isBasketOpen: boolean;
  pulseTick: number;
  openBasket: () => void;
  closeBasket: () => void;
  toggleBasket: () => void;
  addToCart: (slug: string, qty?: number) => void;
  triggerFlyToCart: (options: FlyToCartOptions) => void;
  removeFromCart: (slug: string) => void;
  updateQty: (slug: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => void;
  isInWishlist: (slug: string) => boolean;
}

const CartContext = createContext<CartContextValue | null>(null);

const CART_KEY = "sg_cart";
const LEGACY_CART_KEY = "gb_cart";
const WISH_KEY = "sg_wishlist";
const LEGACY_WISH_KEY = "gb_wishlist";

function isElementVisible(el: Element | null): el is HTMLElement {
  if (!(el instanceof HTMLElement)) return false;
  if (el.closest('[data-state="hidden"], [data-state="closed"]')) return false;
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return false;
  const style = window.getComputedStyle(el);
  return style.display !== "none" && style.visibility !== "hidden";
}

function resolveCartTarget(isBasketOpen: boolean): HTMLElement | null {
  if (typeof document === "undefined" || typeof window === "undefined") return null;

  const isDesktop = window.innerWidth >= 1024;
  const selectors = isBasketOpen
    ? [
        '[data-cart-target="floating-basket-panel"]',
        '[data-cart-target="floating-basket"]',
        '[data-cart-target="mobile-cart"]',
        '[data-cart-target="header-cart"]',
      ]
    : isDesktop
      ? ['[data-cart-target="floating-basket"]', '[data-cart-target="header-cart"]']
      : [
          '[data-cart-target="mobile-cart"]',
          '[data-cart-target="floating-basket"]',
          '[data-cart-target="header-cart"]',
        ];

  for (const selector of selectors) {
    const candidates = document.querySelectorAll(selector);
    for (const candidate of candidates) {
      if (isElementVisible(candidate)) {
        return candidate;
      }
    }
  }
  return null;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isBasketOpen, setIsBasketOpen] = useState(false);
  const [pulseTick, setPulseTick] = useState(0);
  const [flights, setFlights] = useState<CartFlight[]>([]);
  const flightIdRef = useRef(0);
  const isBasketOpenRef = useRef(isBasketOpen);
  isBasketOpenRef.current = isBasketOpen;

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const c = localStorage.getItem(CART_KEY) ?? localStorage.getItem(LEGACY_CART_KEY);
      if (c) {
        setItems(JSON.parse(c));
        if (!localStorage.getItem(CART_KEY)) localStorage.setItem(CART_KEY, c);
      }
      const w = localStorage.getItem(WISH_KEY) ?? localStorage.getItem(LEGACY_WISH_KEY);
      if (w) {
        setWishlist(JSON.parse(w));
        if (!localStorage.getItem(WISH_KEY)) localStorage.setItem(WISH_KEY, w);
      }
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !hydrated) return;
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  useEffect(() => {
    if (typeof window === "undefined" || !hydrated) return;
    localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  const openBasket = useCallback(() => setIsBasketOpen(true), []);
  const closeBasket = useCallback(() => setIsBasketOpen(false), []);
  const toggleBasket = useCallback(() => setIsBasketOpen((v) => !v), []);

  const triggerPulse = useCallback(() => {
    setPulseTick((t) => t + 1);
  }, []);

  const handleFlightComplete = useCallback(
    (id: number) => {
      setFlights((prev) => prev.filter((f) => f.id !== id));
      triggerPulse();
    },
    [triggerPulse],
  );

  const triggerFlyToCart = useCallback(
    ({ imageSrc, productName, sourceEl }: FlyToCartOptions) => {
      if (typeof window === "undefined") return;

      const prefersReducedMotion =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReducedMotion || !sourceEl) {
        triggerPulse();
        return;
      }

      const targetEl = resolveCartTarget(isBasketOpenRef.current);
      if (!targetEl) {
        triggerPulse();
        return;
      }

      const sourceRect = sourceEl.getBoundingClientRect();
      const targetRect = targetEl.getBoundingClientRect();
      if (sourceRect.width <= 0 || sourceRect.height <= 0) {
        triggerPulse();
        return;
      }

      const id = ++flightIdRef.current;
      const isFloatingTarget = targetEl.getAttribute("data-cart-target") === "floating-basket";
      const endX = isFloatingTarget
        ? Math.min(window.innerWidth - 36, targetRect.left + targetRect.width / 2)
        : targetRect.left + targetRect.width / 2;
      setFlights((prev) => [
        ...prev.slice(-5),
        {
          id,
          imageSrc,
          productName,
          startX: sourceRect.left + sourceRect.width / 2,
          startY: sourceRect.top + sourceRect.height / 2,
          endX,
          endY: targetRect.top + targetRect.height / 2,
        },
      ]);
    },
    [triggerPulse],
  );

  const addToCart = useCallback((slug: string, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.slug === slug);
      if (existing) {
        return prev.map((i) => (i.slug === slug ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { slug, qty }];
    });
  }, []);

  const removeFromCart = useCallback((slug: string) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  }, []);

  const updateQty = useCallback((slug: string, qty: number) => {
    if (qty < 1) {
      setItems((prev) => prev.filter((i) => i.slug !== slug));
      return;
    }
    setItems((prev) => prev.map((i) => (i.slug === slug ? { ...i, qty } : i)));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const toggleWishlist = useCallback((slug: string) => {
    setWishlist((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
  }, []);

  const isInWishlist = useCallback((slug: string) => wishlist.includes(slug), [wishlist]);

  const detailedItems = items
    .map((i) => {
      const product = allProducts.find((p) => p.slug === i.slug);
      return product ? { product, qty: i.qty } : null;
    })
    .filter((x): x is { product: CatalogProduct; qty: number } => x !== null);

  const count = detailedItems.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = detailedItems.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const totalSavings = detailedItems.reduce((sum, { product, qty }) => {
    if (product.originalPrice && product.originalPrice > product.price) {
      return sum + (product.originalPrice - product.price) * qty;
    }
    return sum;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        wishlist,
        count,
        subtotal,
        totalSavings,
        detailedItems,
        isBasketOpen,
        pulseTick,
        openBasket,
        closeBasket,
        toggleBasket,
        addToCart,
        triggerFlyToCart,
        removeFromCart,
        updateQty,
        clearCart,
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
      <CartFlyOverlay flights={flights} onFlightComplete={handleFlightComplete} />
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
