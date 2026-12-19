import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useCart } from "@/lib/cart";

const FREE_DELIVERY_THRESHOLD = 1500;

export function FloatingCart() {
  const {
    count,
    subtotal,
    totalSavings,
    detailedItems,
    isBasketOpen,
    pulseTick,
    openBasket,
    closeBasket,
    updateQty,
    removeFromCart,
  } = useCart();

  const [chatOpen, setChatOpen] = useState(false);
  const basketRootRef = useRef<HTMLDivElement | null>(null);
  const triggerBtnRef = useRef<HTMLButtonElement | null>(null);

  const whatsappNumber = "8801820007128";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "আসসালামু আলাইকুম, SaudaGhor (সওদাঘর) সম্পর্কে আমার একটি প্রশ্ন আছে।",
  )}`;

  const isFreeDelivery = subtotal > FREE_DELIVERY_THRESHOLD;
  const remainingForFreeDelivery = isFreeDelivery
    ? 0
    : subtotal === FREE_DELIVERY_THRESHOLD
      ? 1
      : FREE_DELIVERY_THRESHOLD - subtotal;
  const deliveryProgress =
    subtotal <= 0 ? 0 : Math.min(100, Math.round((subtotal / (FREE_DELIVERY_THRESHOLD + 1)) * 100));

  // Outside-click dismissal for the folding basket
  useEffect(() => {
    if (!isBasketOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (basketRootRef.current && !basketRootRef.current.contains(target)) {
        closeBasket();
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isBasketOpen, closeBasket]);

  // Escape key dismissal for basket and chat panel
  useEffect(() => {
    if (!isBasketOpen && !chatOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (isBasketOpen) {
        closeBasket();
        window.requestAnimationFrame(() => triggerBtnRef.current?.focus());
      } else if (chatOpen) {
        setChatOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isBasketOpen, chatOpen, closeBasket]);

  const handleOpenBasket = () => {
    setChatOpen(false);
    openBasket();
  };

  const handleToggleChat = () => {
    setChatOpen((prev) => {
      const next = !prev;
      if (next && isBasketOpen) {
        closeBasket();
      }
      return next;
    });
  };

  const itemLabel = count === 1 ? "Item" : "Items";

  return (
    <>
      {/* Right-Edge Folding Shopping Cart Basket (Web View + Mobile/Tablet) */}
      <div ref={basketRootRef}>
        {/* Collapsed Docked Pill */}
        <div
          className={`fixed right-0 top-[clamp(168px,52dvh,calc(100dvh-216px))] lg:top-[clamp(240px,57dvh,calc(100dvh-156px))] -translate-y-1/2 z-30 ${
            isBasketOpen ? "pointer-events-none" : "pointer-events-auto"
          }`}
        >
          <div
            data-state={isBasketOpen ? "hidden" : "visible"}
            aria-hidden={isBasketOpen}
            className="folding-basket-pill"
          >
            <button
              ref={triggerBtnRef}
              type="button"
              tabIndex={isBasketOpen ? -1 : 0}
              onClick={handleOpenBasket}
              aria-expanded={isBasketOpen}
              aria-controls="folding-cart-panel"
              aria-label={`Unfold shopping basket: ${count} ${itemLabel}, subtotal ৳${subtotal.toLocaleString()}`}
              data-cart-target="floating-basket"
              className="group block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-l-md"
            >
              <div
                key={pulseTick}
                className={`flex flex-col items-stretch min-w-[64px] sm:min-w-[68px] rounded-l-md overflow-hidden border border-r-0 border-primary/20 shadow-[0_4px_14px_rgba(0,0,0,0.16)] transition-transform duration-200 group-hover:-translate-x-0.5 ${
                  pulseTick > 0 ? "animate-cart-bounce" : ""
                }`}
              >
                <div className="relative bg-primary text-primary-foreground px-2 pt-2 pb-1.5 flex flex-col items-center">
                  <ChevronLeft
                    size={10}
                    className="hidden lg:block absolute left-0.5 top-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-200 group-hover:opacity-85"
                    aria-hidden="true"
                  />
                  <div className="relative">
                    <ShoppingBag size={18} strokeWidth={2.1} />
                    {count > 0 && (
                      <span
                        aria-hidden="true"
                        className="animate-cart-badge-pop absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-card text-primary text-[9px] font-bold flex items-center justify-center shadow-sm tabular-nums"
                      >
                        {count > 99 ? "99+" : count}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-semibold mt-1 whitespace-nowrap tabular-nums leading-tight">
                    {count} {itemLabel}
                  </span>
                </div>
                <div className="bg-card text-primary px-2 py-1 text-[11px] font-bold text-center tabular-nums border-t border-primary/15 whitespace-nowrap">
                  ৳{subtotal.toLocaleString()}
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Unfolded Folding Basket Panel */}
        <div
          className={`folding-basket-stage fixed right-0 top-[68px] lg:top-[calc(50%+22px)] lg:-translate-y-1/2 z-[45] ${
            isBasketOpen ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <section
            id="folding-cart-panel"
            role="region"
            aria-label="Shopping basket"
            aria-hidden={!isBasketOpen}
            data-state={isBasketOpen ? "open" : "closed"}
            className="folding-basket-panel w-[min(340px,calc(100vw-12px))] sm:w-[356px] max-h-[min(430px,calc(100dvh-220px))] lg:max-h-[min(480px,calc(100dvh-224px))] flex flex-col rounded-l-2xl bg-card border border-r-0 border-border shadow-[0_14px_38px_rgba(0,0,0,0.2)] overflow-hidden"
          >
            {/* Panel Header */}
            <div className="bg-primary text-primary-foreground px-4 py-3 flex items-center justify-between gap-2 flex-shrink-0">
              <div
                data-cart-target="floating-basket-panel"
                className="flex items-center gap-2 min-w-0"
              >
                <div
                  key={pulseTick}
                  className={`w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center flex-shrink-0 ${
                    pulseTick > 0 ? "animate-cart-badge-pop" : ""
                  }`}
                >
                  <ShoppingBag size={17} />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-bold leading-tight truncate">My Basket</h2>
                  <p className="text-[11px] text-primary-foreground/90 tabular-nums leading-tight mt-0.5">
                    {count} {itemLabel} · ৳{subtotal.toLocaleString()}
                  </p>
                </div>
              </div>

              <button
                type="button"
                tabIndex={isBasketOpen ? 0 : -1}
                onClick={() => {
                  closeBasket();
                  window.requestAnimationFrame(() => triggerBtnRef.current?.focus());
                }}
                aria-label="Fold shopping basket"
                className="inline-flex items-center gap-1 rounded-full bg-white/15 hover:bg-white/25 active:bg-white/30 px-2.5 py-1 text-xs font-semibold transition-colors flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Fold</span>
                <ChevronRight size={14} aria-hidden="true" />
              </button>
            </div>

            {/* Delivery Progress & Savings Note */}
            <div className="bg-secondary/70 border-b border-border px-4 py-2 flex-shrink-0">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="flex items-center gap-1.5 text-foreground font-medium min-w-0">
                  <Truck size={13} className="text-primary flex-shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    {subtotal === 0
                      ? `Free Dhaka delivery over ৳${FREE_DELIVERY_THRESHOLD.toLocaleString()}`
                      : isFreeDelivery
                        ? "Free inside-Dhaka delivery unlocked!"
                        : `Add ৳${remainingForFreeDelivery.toLocaleString()} more for free Dhaka delivery`}
                  </span>
                </span>
                {totalSavings > 0 && (
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-save/15 text-save px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap flex-shrink-0 tabular-nums">
                    <Sparkles size={10} aria-hidden="true" />
                    Save ৳{totalSavings.toLocaleString()}
                  </span>
                )}
              </div>
              {subtotal > 0 && (
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-border overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isFreeDelivery ? "bg-success" : "bg-primary"
                    }`}
                    style={{ width: `${deliveryProgress}%` }}
                  />
                </div>
              )}
            </div>

            {/* Folding Accordion Item List */}
            <div
              data-state={isBasketOpen ? "open" : "closed"}
              className="folding-basket-accordion flex-1 min-h-0"
            >
              <div className="flex flex-col min-h-0 max-h-full">
                {detailedItems.length === 0 ? (
                  <div className="px-5 py-7 text-center">
                    <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                      <ShoppingBag size={22} />
                    </div>
                    <p className="mt-3 text-sm font-semibold text-foreground">
                      Your basket is empty
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Add pure honey, oil, dates, or spices to get started.
                    </p>
                    <Link
                      to="/shop"
                      tabIndex={isBasketOpen ? 0 : -1}
                      onClick={closeBasket}
                      className="mt-4 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                      Browse Shop
                    </Link>
                  </div>
                ) : (
                  <ul className="overflow-y-auto overscroll-contain divide-y divide-border max-h-[210px] lg:max-h-[250px]">
                    {detailedItems.map(({ product, qty }) => (
                      <li key={product.slug} className="px-3.5 py-2.5 flex items-center gap-2.5">
                        <Link
                          to="/products/$slug"
                          params={{ slug: product.slug }}
                          tabIndex={isBasketOpen ? 0 : -1}
                          onClick={closeBasket}
                          className="w-12 h-12 rounded-lg overflow-hidden bg-muted border border-border/60 flex-shrink-0"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </Link>

                        <div className="flex-1 min-w-0">
                          <Link
                            to="/products/$slug"
                            params={{ slug: product.slug }}
                            tabIndex={isBasketOpen ? 0 : -1}
                            onClick={closeBasket}
                            className="text-xs font-semibold text-foreground line-clamp-1 hover:text-primary transition-colors"
                          >
                            {product.name}
                          </Link>
                          <div className="flex items-center justify-between gap-2 mt-1.5">
                            <div className="inline-flex items-center border border-border rounded-md bg-background">
                              <button
                                type="button"
                                tabIndex={isBasketOpen ? 0 : -1}
                                onClick={() => updateQty(product.slug, qty - 1)}
                                aria-label={
                                  qty === 1
                                    ? `Remove ${product.name} from basket`
                                    : `Decrease quantity of ${product.name}`
                                }
                                className="w-6 h-6 flex items-center justify-center text-foreground hover:bg-muted transition-colors rounded-l-md"
                              >
                                <Minus size={11} />
                              </button>
                              <span className="px-2 text-xs font-semibold tabular-nums min-w-[24px] text-center">
                                {qty}
                              </span>
                              <button
                                type="button"
                                tabIndex={isBasketOpen ? 0 : -1}
                                onClick={() => updateQty(product.slug, qty + 1)}
                                aria-label={`Increase quantity of ${product.name}`}
                                className="w-6 h-6 flex items-center justify-center text-foreground hover:bg-muted transition-colors rounded-r-md"
                              >
                                <Plus size={11} />
                              </button>
                            </div>

                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-bold text-price tabular-nums">
                                ৳{(product.price * qty).toLocaleString()}
                              </span>
                              <button
                                type="button"
                                tabIndex={isBasketOpen ? 0 : -1}
                                onClick={() => removeFromCart(product.slug)}
                                aria-label={`Remove ${product.name}`}
                                className="p-1 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Footer Summary & CTAs */}
            {detailedItems.length > 0 && (
              <div className="border-t border-border bg-card px-4 py-3 space-y-2.5 flex-shrink-0">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="text-muted-foreground font-medium">Subtotal</span>
                  <div className="text-right">
                    <span className="text-base font-bold text-price tabular-nums">
                      ৳{subtotal.toLocaleString()}
                    </span>
                    <span className="block text-[10px] text-muted-foreground">
                      {isFreeDelivery
                        ? "Inside Dhaka: Free delivery"
                        : "Inside Dhaka: ৳70 delivery"}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/cart"
                    tabIndex={isBasketOpen ? 0 : -1}
                    onClick={closeBasket}
                    className="rounded-md border border-border py-2 text-center text-xs font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
                  >
                    View Cart
                  </Link>
                  <Link
                    to="/checkout"
                    tabIndex={isBasketOpen ? 0 : -1}
                    onClick={closeBasket}
                    className="rounded-md bg-primary py-2 text-center text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* WhatsApp Chat Panel */}
      {chatOpen && (
        <div className="fixed right-3 bottom-32 lg:bottom-24 z-40 w-[300px] rounded-2xl shadow-2xl overflow-hidden border border-border animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="bg-gradient-to-br from-[#25D366] to-[#128C7E] p-5 text-white">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <WhatsAppIcon className="w-6 h-6 text-white" />
              </div>
              <button
                onClick={() => setChatOpen(false)}
                aria-label="Close chat"
                className="text-white/90 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
            <h3 className="font-bold text-base leading-tight">Hi there! 👋</h3>
            <p className="text-xs text-white/90 mt-1">
              Welcome to SaudaGhor! How can we help you today?
            </p>
          </div>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-card hover:bg-muted px-4 py-3 transition-colors"
          >
            <span className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center flex-shrink-0">
              <WhatsAppIcon className="w-5 h-5 text-white" />
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground">Message SaudaGhor</p>
              <p className="text-xs text-muted-foreground">
                +880 1820-007128 · Typically replies fast
              </p>
            </div>
          </a>
        </div>
      )}

      {/* WhatsApp floating button */}
      <button
        onClick={handleToggleChat}
        aria-label="Chat on WhatsApp"
        className="fixed right-3 bottom-20 lg:bottom-6 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe57] text-white shadow-2xl flex items-center justify-center transition-transform hover:scale-105"
      >
        {chatOpen ? <X size={24} /> : <WhatsAppIcon className="w-7 h-7" />}
      </button>
    </>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}
