import { createFileRoute, notFound, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Heart,
  MessageCircle,
  Minus,
  PackageCheck,
  Phone,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Star,
  Truck,
  X,
  ZoomIn,
} from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { getProductBySlug, getRelatedProducts, getCategoryName } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/lib/auth";

interface ProductReview {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  isSample?: boolean;
}

const PHONE_DISPLAY = "+880 1820-007128";
const PHONE_HREF = "tel:+8801820007128";
const WHATSAPP_NUMBER = "8801820007128";
const FREE_DELIVERY_THRESHOLD = 1500;

function getSampleReviews(productName: string): ProductReview[] {
  return [
    {
      id: "sample-1",
      author: "Mahmudul Hasan",
      rating: 5,
      comment: `Ordered ${productName} from SaudaGhor. Packaging was clean and tamper-proof, and the aroma feels genuinely fresh.`,
      date: "14/06/2026",
      isSample: true,
    },
    {
      id: "sample-2",
      author: "Farzana Akter",
      rating: 5,
      comment:
        "Fast Dhaka delivery with Cash on Delivery. Quality matched expectations—will reorder for our family pantry.",
      date: "02/06/2026",
      isSample: true,
    },
  ];
}

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProductBySlug(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const product = loaderData?.product;
    if (!product) return { meta: [{ title: "Product — SaudaGhor" }] };
    return {
      meta: [
        { title: `${product.name} — SaudaGhor` },
        { name: "description", content: product.description },
        { property: "og:title", content: `${product.name} — SaudaGhor` },
        { property: "og:description", content: product.description },
        { property: "og:image", content: product.image },
        { name: "twitter:image", content: product.image },
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: () => (
    <PageLayout>
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-foreground">Product not found</h1>
        <Link to="/shop" className="mt-4 inline-block text-primary hover:underline">
          Back to Shop
        </Link>
      </div>
    </PageLayout>
  ),
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const navigate = useNavigate();
  const { addToCart, triggerFlyToCart, toggleWishlist, isInWishlist } = useCart();
  const { user } = useAuth();

  const mainImgRef = useRef<HTMLImageElement | null>(null);
  const tabsRef = useRef<HTMLDivElement | null>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement | null>(null);

  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"desc" | "usage" | "shipping" | "reviews">("desc");
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Gallery hover zoom & lightbox state
  const [zoomActive, setZoomActive] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Client-side persisted reviews per product
  const [userReviews, setUserReviews] = useState<ProductReview[]>([]);
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const related = useMemo(() => getRelatedProducts(product.slug, 4), [product.slug]);
  const categoryName = getCategoryName(product.category);
  const brandSlug = product.brand.toLowerCase().replace(/\s+/g, "-");
  const wished = isInWishlist(product.slug);
  const savings = product.originalPrice ? product.originalPrice - product.price : 0;
  const savingsPercent =
    product.originalPrice && savings > 0 ? Math.round((savings / product.originalPrice) * 100) : 0;
  const inStock = product.inStock !== false;
  const lineTotal = product.price * qty;
  const qualifiesFreeDhaka = lineTotal > FREE_DELIVERY_THRESHOLD;

  const whatsappOrderHref = useMemo(() => {
    const message = `আসসালামু আলাইকুম, আমি SaudaGhor থেকে "${product.name}" (${qty} টি, মোট ৳${lineTotal.toLocaleString()}) অর্ডার করতে চাই।`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }, [product.name, qty, lineTotal]);

  const sampleReviews = useMemo(() => getSampleReviews(product.name), [product.name]);
  const allReviews = useMemo(
    () => [...userReviews, ...sampleReviews],
    [userReviews, sampleReviews],
  );
  const avgRating = useMemo(() => {
    if (allReviews.length === 0) return 0;
    const sum = allReviews.reduce((acc, r) => acc + r.rating, 0);
    return Math.round((sum / allReviews.length) * 10) / 10;
  }, [allReviews]);

  // Reset per-product UI state & load persisted reviews when navigating between products
  useEffect(() => {
    setQty(1);
    setTab("desc");
    setAddedFeedback(false);
    setLightboxOpen(false);
    setZoomActive(false);
    setReviewSubmitted(false);
    setReviewError(null);

    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem(`sg_reviews_${product.slug}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setUserReviews(parsed);
          return;
        }
      }
    } catch {
      // ignore malformed storage
    }
    setUserReviews([]);
  }, [product.slug]);

  useEffect(() => {
    if (user?.name && !reviewName) {
      setReviewName(user.name);
    }
  }, [user?.name, reviewName]);

  // Lightbox Escape key dismissal + scroll lock
  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => lightboxCloseRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen]);

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    addToCart(product.slug, qty);
    triggerFlyToCart({
      imageSrc: product.image,
      productName: product.name,
      sourceEl: mainImgRef.current ?? e.currentTarget,
    });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  const handleBuy = () => {
    addToCart(product.slug, qty);
    navigate({ to: "/checkout" });
  };

  const handleGalleryMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomOrigin({ x, y });
  };

  const handleReviewSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!reviewName.trim()) {
      setReviewError("Please enter your name.");
      return;
    }
    if (reviewComment.trim().length < 8) {
      setReviewError("Please write at least a short review (8+ characters).");
      return;
    }
    setReviewError(null);
    const nextReview: ProductReview = {
      id: `rev-${Date.now()}`,
      author: reviewName.trim(),
      rating: reviewRating,
      comment: reviewComment.trim(),
      date: new Date().toLocaleDateString("en-GB"),
      isSample: false,
    };
    const nextList = [nextReview, ...userReviews];
    setUserReviews(nextList);
    if (typeof window !== "undefined") {
      localStorage.setItem(`sg_reviews_${product.slug}`, JSON.stringify(nextList));
    }
    setReviewComment("");
    setReviewRating(5);
    setReviewSubmitted(true);
    window.setTimeout(() => setReviewSubmitted(false), 3000);
  };

  const jumpToReviews = () => {
    setTab("reviews");
    tabsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <PageLayout>
      <PageHero
        title={product.name}
        breadcrumbs={[
          { label: "Shop", to: "/shop" },
          { label: categoryName, to: `/collections/${product.category}` },
          { label: product.name },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 lg:pr-24 xl:pr-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Clean Single-Image Gallery with Hover Zoom & Lightbox */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-xs">
              <div
                onMouseEnter={() => setZoomActive(true)}
                onMouseLeave={() => setZoomActive(false)}
                onMouseMove={handleGalleryMouseMove}
                className="relative aspect-square bg-muted overflow-hidden group"
              >
                {/* Top-left badges */}
                <div className="absolute top-3 left-3 z-10 flex flex-wrap gap-1.5 pointer-events-none">
                  {product.badge && (
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-xs ${
                        product.badge === "offered"
                          ? "bg-badge-offer text-primary-foreground"
                          : product.badge === "best-selling"
                            ? "bg-badge-best text-primary-foreground"
                            : "bg-badge-new text-primary-foreground"
                      }`}
                    >
                      {product.badge === "offered"
                        ? "Offered Item"
                        : product.badge === "best-selling"
                          ? "Best Selling"
                          : "New Arrival"}
                    </span>
                  )}
                  {savings > 0 && (
                    <span className="bg-primary text-primary-foreground text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-xs tabular-nums">
                      Save ৳{savings.toLocaleString()}
                    </span>
                  )}
                </div>

                {/* Top-right wishlist icon */}
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.slug)}
                  aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
                  aria-pressed={wished}
                  className={`absolute top-3 right-3 z-20 w-10 h-10 rounded-full border shadow-sm flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    wished
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card/95 text-foreground border-border hover:text-primary"
                  }`}
                >
                  <Heart size={18} fill={wished ? "currentColor" : "none"} />
                </button>

                {/* Main gallery image (fly-to-cart source ref preserved) */}
                <img
                  ref={mainImgRef}
                  src={product.image}
                  alt={product.name}
                  decoding="async"
                  style={
                    zoomActive
                      ? {
                          transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                          transform: "scale3d(1.6, 1.6, 1)",
                        }
                      : undefined
                  }
                  className="w-full h-full object-cover transition-transform duration-200 ease-out motion-reduce:transition-none motion-reduce:transform-none cursor-zoom-in"
                  onClick={() => setLightboxOpen(true)}
                />

                {/* Bottom-right zoom button */}
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Zoom image of ${product.name}`}
                  className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-card/95 backdrop-blur-xs border border-border px-3 py-1.5 text-xs font-medium text-foreground shadow-sm hover:border-primary hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <ZoomIn size={14} aria-hidden="true" />
                  <span>Zoom</span>
                </button>
              </div>

              {/* Clean gallery footer strip */}
              <div className="px-4 py-2.5 border-t border-border bg-secondary/40 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-primary" aria-hidden="true" />
                  100% Authentic SaudaGhor Product
                </span>
                <span className="tabular-nums font-medium text-foreground">{product.weight}</span>
              </div>
            </div>
          </div>

          {/* Right Column: High-Converting Buy Box */}
          <div className="lg:col-span-6 space-y-5">
            {/* Meta badges */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <Link
                to="/collections/$slug"
                params={{ slug: product.category }}
                className="rounded-full bg-primary/10 text-primary font-semibold px-2.5 py-0.5 hover:bg-primary/15 transition-colors"
              >
                {categoryName}
              </Link>
              <Link
                to="/brands/$slug"
                params={{ slug: brandSlug }}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Brand: <span className="font-medium text-foreground">{product.brand}</span>
              </Link>
              <span className="text-border" aria-hidden="true">
                |
              </span>
              <span className="text-muted-foreground tabular-nums">
                SKU: <span className="font-medium text-foreground">{product.sku}</span>
              </span>
            </div>

            {/* Title & Rating Summary */}
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground leading-tight">
                {product.name}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={jumpToReviews}
                  className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  <span className="inline-flex items-center text-primary" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={13}
                        fill={star <= Math.round(avgRating) ? "currentColor" : "none"}
                      />
                    ))}
                  </span>
                  <span className="font-semibold text-foreground tabular-nums">{avgRating}</span>
                  <span>({allReviews.length} reviews)</span>
                </button>
                <span className="text-border" aria-hidden="true">
                  ·
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-semibold ${
                    inStock ? "text-success" : "text-destructive"
                  }`}
                >
                  <CheckCircle2 size={14} aria-hidden="true" />
                  {inStock ? "In Stock — Ready to Ship" : "Out of Stock"}
                </span>
              </div>
            </div>

            {/* Price Block */}
            <div className="rounded-xl bg-secondary/50 border border-border px-4 py-3.5">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="text-3xl sm:text-4xl font-bold text-price tabular-nums">
                  ৳{product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-lg text-price-old line-through tabular-nums">
                    ৳{product.originalPrice.toLocaleString()}
                  </span>
                )}
                {savings > 0 && (
                  <span className="rounded-full bg-save/15 text-save text-xs font-semibold px-2.5 py-0.5 tabular-nums">
                    Save ৳{savings.toLocaleString()} ({savingsPercent}% OFF)
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Quantity Stepper + Live Total + Wishlist */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-foreground">Quantity</span>
                <div className="inline-flex items-center border border-border rounded-lg bg-card">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-10 flex items-center justify-center text-foreground hover:bg-muted transition-colors rounded-l-lg"
                  >
                    <Minus size={15} />
                  </button>
                  <span className="px-4 font-semibold text-sm min-w-[44px] text-center tabular-nums">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-10 h-10 flex items-center justify-center text-foreground hover:bg-muted transition-colors rounded-r-lg"
                  >
                    <Plus size={15} />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {qty > 1 && (
                  <span className="text-xs text-muted-foreground tabular-nums">
                    Total:{" "}
                    <strong className="text-sm text-price font-bold">
                      ৳{lineTotal.toLocaleString()}
                    </strong>
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.slug)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 h-10 text-xs font-semibold transition-colors ${
                    wished
                      ? "bg-primary/10 text-primary border-primary"
                      : "bg-card text-foreground border-border hover:border-primary hover:text-primary"
                  }`}
                >
                  <Heart size={15} fill={wished ? "currentColor" : "none"} />
                  <span>{wished ? "Saved" : "Wishlist"}</span>
                </button>
              </div>
            </div>

            {/* Full-Width Primary Conversion CTAs */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleBuy}
                disabled={!inStock}
                className="w-full flex items-center justify-center gap-2 rounded-lg bg-primary py-3.5 px-5 text-sm sm:text-base font-bold text-primary-foreground shadow-sm hover:bg-primary/90 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag size={18} aria-hidden="true" />
                <span>Buy Now — Cash on Delivery</span>
              </button>

              <button
                type="button"
                onClick={handleAdd}
                disabled={!inStock}
                className="w-full flex items-center justify-center gap-2 rounded-lg border-2 border-primary bg-card py-3 px-5 text-sm font-bold text-primary hover:bg-primary/5 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {addedFeedback ? (
                  <>
                    <Check size={17} aria-hidden="true" />
                    <span>Added to Basket</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart size={17} aria-hidden="true" />
                    <span>Add To Cart</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick Order via Call / WhatsApp (+880 1820-007128) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={PHONE_HREF}
                className="flex items-center justify-center gap-2 rounded-lg border border-border bg-card py-2.5 px-3 text-xs sm:text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
              >
                <Phone size={15} className="text-primary flex-shrink-0" aria-hidden="true" />
                <span>Call: {PHONE_DISPLAY}</span>
              </a>
              <a
                href={whatsappOrderHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg bg-[#25D366] hover:bg-[#1ebe57] py-2.5 px-3 text-xs sm:text-sm font-semibold text-white transition-colors"
              >
                <MessageCircle size={16} className="flex-shrink-0" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>
            </div>

            {/* Compact Delivery & Trust Info Box */}
            <div className="rounded-xl border border-border bg-card divide-y divide-border text-xs">
              <div className="px-4 py-3 flex items-start gap-3">
                <Truck size={17} className="text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="font-semibold text-foreground">Inside Dhaka Delivery</span>
                    <span className="font-semibold text-foreground tabular-nums">
                      {qualifiesFreeDhaka ? (
                        <span className="text-success">Free (Over ৳1,500)</span>
                      ) : (
                        "৳70 · 1–2 days"
                      )}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 flex-wrap text-muted-foreground">
                    <span>Outside Dhaka Delivery</span>
                    <span className="font-medium text-foreground tabular-nums">
                      ৳130 · 2–4 days
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 divide-x divide-border text-center">
                <div className="p-2.5">
                  <ShieldCheck className="mx-auto text-primary" size={16} aria-hidden="true" />
                  <p className="mt-1 font-medium text-foreground text-[11px]">100% Pure</p>
                </div>
                <div className="p-2.5">
                  <PackageCheck className="mx-auto text-primary" size={16} aria-hidden="true" />
                  <p className="mt-1 font-medium text-foreground text-[11px]">Sealed Pack</p>
                </div>
                <div className="p-2.5">
                  <RotateCcw className="mx-auto text-primary" size={16} aria-hidden="true" />
                  <p className="mt-1 font-medium text-foreground text-[11px]">24h Return</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Structured Details Tabs */}
        <div
          ref={tabsRef}
          className="mt-10 rounded-2xl bg-card border border-border overflow-hidden scroll-mt-24"
        >
          <div
            role="tablist"
            aria-label="Product details tabs"
            className="border-b border-border flex overflow-x-auto px-4 sm:px-6 gap-5 sm:gap-7"
          >
            {[
              { id: "desc" as const, label: "Description & Specs" },
              { id: "usage" as const, label: "Usage & Storage" },
              { id: "shipping" as const, label: "Delivery & Returns" },
              { id: "reviews" as const, label: `Customer Reviews (${allReviews.length})` },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`whitespace-nowrap py-3.5 text-sm font-semibold border-b-2 transition-colors ${
                  tab === t.id
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="p-5 sm:p-6 text-sm text-foreground leading-relaxed">
            {tab === "desc" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <h2 className="text-base font-bold text-foreground mb-2">About This Product</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {product.longDescription}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-foreground mb-2.5">Key Highlights</h3>
                    <ul className="space-y-2">
                      {product.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-muted-foreground">
                          <CheckCircle2
                            size={16}
                            className="text-success mt-0.5 flex-shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <h3 className="text-sm font-bold text-foreground mb-2.5">Key Specifications</h3>
                  <dl className="rounded-xl border border-border divide-y divide-border text-xs sm:text-sm overflow-hidden">
                    {[
                      { label: "Brand", value: product.brand },
                      { label: "Category", value: categoryName },
                      { label: "Pack Size", value: product.weight },
                      { label: "SKU", value: product.sku },
                      { label: "Origin", value: product.usageStorage.origin },
                      { label: "Shelf Life", value: product.usageStorage.shelfLife },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="grid grid-cols-[110px_1fr] gap-3 px-3.5 py-2.5 bg-card odd:bg-muted/35"
                      >
                        <dt className="font-medium text-muted-foreground">{row.label}</dt>
                        <dd className="font-medium text-foreground">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            )}

            {tab === "usage" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-border bg-muted/30 p-4">
                  <h3 className="font-bold text-foreground text-sm mb-1.5">Recommended Usage</h3>
                  <p className="text-muted-foreground text-sm">{product.usageStorage.usage}</p>
                </div>
                <div className="rounded-xl border border-border bg-muted/30 p-4">
                  <h3 className="font-bold text-foreground text-sm mb-1.5">Storage Guidelines</h3>
                  <p className="text-muted-foreground text-sm">{product.usageStorage.storage}</p>
                </div>
                <div className="rounded-xl border border-border bg-muted/30 p-4 md:col-span-2">
                  <h3 className="font-bold text-foreground text-sm mb-1.5">
                    SaudaGhor Purity Promise
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Every SaudaGhor batch is sourced directly from vetted local farms, apiaries, or
                    trusted importers and sealed hygienically. Need guidance on storage or bulk
                    orders? Call{" "}
                    <a href={PHONE_HREF} className="text-primary font-medium hover:underline">
                      {PHONE_DISPLAY}
                    </a>
                    .
                  </p>
                </div>
              </div>
            )}

            {tab === "shipping" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-bold text-foreground text-sm mb-3">
                    Delivery Charges &amp; Timelines
                  </h3>
                  <div className="overflow-x-auto rounded-lg border border-border">
                    <table className="w-full text-xs sm:text-sm">
                      <thead className="bg-muted/60">
                        <tr>
                          <th className="text-left px-3.5 py-2.5 font-semibold">Zone</th>
                          <th className="text-left px-3.5 py-2.5 font-semibold">Charge</th>
                          <th className="text-left px-3.5 py-2.5 font-semibold">Delivery Time</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        <tr>
                          <td className="px-3.5 py-2.5 font-medium">Inside Dhaka</td>
                          <td className="px-3.5 py-2.5">৳70 (Free over ৳1,500)</td>
                          <td className="px-3.5 py-2.5">1–2 business days</td>
                        </tr>
                        <tr>
                          <td className="px-3.5 py-2.5 font-medium">Outside Dhaka</td>
                          <td className="px-3.5 py-2.5">৳130</td>
                          <td className="px-3.5 py-2.5">2–4 business days</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-foreground text-sm mb-3">
                    Easy Return &amp; Support Policy
                  </h3>
                  <ul className="space-y-2 text-muted-foreground text-sm list-disc list-inside">
                    <li>Cash on Delivery, bKash, and major cards accepted nationwide.</li>
                    <li>
                      Report damaged, leaked, or wrong items within 24 hours of delivery for a fast
                      replacement or refund.
                    </li>
                    <li>
                      Support hotline:{" "}
                      <a href={PHONE_HREF} className="text-primary font-medium hover:underline">
                        {PHONE_DISPLAY}
                      </a>{" "}
                      or{" "}
                      <a
                        href="mailto:info@saudaghor.com"
                        className="text-primary font-medium hover:underline"
                      >
                        info@saudaghor.com
                      </a>
                      .
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {tab === "reviews" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Summary & Reviews List */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="rounded-xl border border-border bg-muted/35 p-4 flex items-center gap-5 flex-wrap">
                    <div className="text-center min-w-[90px]">
                      <p className="text-3xl font-bold text-foreground tabular-nums">{avgRating}</p>
                      <div
                        className="flex justify-center text-primary mt-1"
                        aria-label={`Rated ${avgRating} out of 5`}
                      >
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={14}
                            fill={star <= Math.round(avgRating) ? "currentColor" : "none"}
                          />
                        ))}
                      </div>
                      <p className="text-[11px] text-muted-foreground mt-1">
                        {allReviews.length} reviews
                      </p>
                    </div>
                    <div className="flex-1 min-w-[180px] space-y-1.5">
                      {[5, 4, 3, 2, 1].map((stars) => {
                        const countForStar = allReviews.filter((r) => r.rating === stars).length;
                        const pct =
                          allReviews.length > 0
                            ? Math.round((countForStar / allReviews.length) * 100)
                            : 0;
                        return (
                          <div key={stars} className="flex items-center gap-2 text-xs">
                            <span className="w-8 text-muted-foreground tabular-nums">{stars}★</span>
                            <div className="flex-1 h-2 rounded-full bg-border overflow-hidden">
                              <div
                                className="h-full rounded-full bg-primary"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <span className="w-6 text-right text-muted-foreground tabular-nums">
                              {countForStar}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {allReviews.map((review) => (
                      <li key={review.id} className="rounded-xl border border-border p-4 bg-card">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-foreground text-sm">
                              {review.author}
                            </span>
                            {review.isSample && (
                              <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                                Sample Review
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-muted-foreground tabular-nums">
                            {review.date}
                          </span>
                        </div>
                        <div className="flex items-center text-primary mt-1" aria-hidden="true">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              size={12}
                              fill={star <= review.rating ? "currentColor" : "none"}
                            />
                          ))}
                        </div>
                        <p className="mt-2 text-sm text-muted-foreground">{review.comment}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Write a Review Form (persisted locally in localStorage) */}
                <div className="lg:col-span-5">
                  <form
                    onSubmit={handleReviewSubmit}
                    className="rounded-xl border border-border bg-muted/25 p-4 sm:p-5 space-y-3.5"
                  >
                    <h3 className="font-bold text-foreground text-sm">Write a Review</h3>
                    <div>
                      <span className="block text-xs font-medium text-foreground mb-1.5">
                        Your Rating
                      </span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setReviewRating(star)}
                            aria-label={`Rate ${star} out of 5`}
                            className="p-1 text-primary hover:scale-110 transition-transform"
                          >
                            <Star size={20} fill={star <= reviewRating ? "currentColor" : "none"} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="review-author"
                        className="block text-xs font-medium text-foreground mb-1"
                      >
                        Your Name
                      </label>
                      <input
                        id="review-author"
                        value={reviewName}
                        onChange={(e) => setReviewName(e.target.value)}
                        placeholder="Enter your name"
                        required
                        className="w-full border border-border rounded-md px-3 py-2 text-sm bg-card focus:border-primary focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="review-comment"
                        className="block text-xs font-medium text-foreground mb-1"
                      >
                        Your Review
                      </label>
                      <textarea
                        id="review-comment"
                        rows={3}
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Share your experience with quality, taste, or delivery..."
                        required
                        className="w-full border border-border rounded-md px-3 py-2 text-sm bg-card focus:border-primary focus:outline-none"
                      />
                    </div>

                    {reviewError && <p className="text-xs text-destructive">{reviewError}</p>}

                    <div className="flex items-center gap-3">
                      <button
                        type="submit"
                        className="rounded-md bg-primary text-primary-foreground px-4 py-2 text-xs font-semibold hover:bg-primary/90 transition-colors"
                      >
                        Submit Review
                      </button>
                      {reviewSubmitted && (
                        <span className="text-xs text-success font-medium">
                          ✓ Saved on this device
                        </span>
                      )}
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Balanced Related Products Grid (4 cards -> crisp single row on desktop, 2x2 on mobile) */}
        {related.length > 0 && (
          <div className="mt-10">
            <div className="flex items-center justify-between gap-3 mb-4 border-b border-border pb-3">
              <h2 className="text-xl font-bold text-foreground relative">
                Related Products
                <span className="absolute -bottom-[13px] left-0 h-[3px] w-16 bg-primary rounded-full" />
              </h2>
              <Link
                to="/collections/$slug"
                params={{ slug: product.category }}
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-primary hover:underline uppercase tracking-wide"
              >
                View All
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Accessible Image Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full-size image of ${product.name}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxOpen(false);
          }}
          className="fixed inset-0 z-[55] bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="relative max-w-2xl w-full rounded-2xl bg-card border border-border shadow-2xl overflow-hidden">
            <button
              ref={lightboxCloseRef}
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-card/95 border border-border text-foreground hover:border-primary hover:text-primary flex items-center justify-center shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <X size={18} />
            </button>
            <div className="aspect-square bg-muted max-h-[75dvh] mx-auto">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="px-4 py-3 border-t border-border bg-card flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-foreground truncate">{product.name}</p>
              <span className="text-sm font-bold text-price tabular-nums flex-shrink-0">
                ৳{product.price.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
