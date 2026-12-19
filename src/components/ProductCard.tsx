import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ShoppingCart, Heart } from "lucide-react";
import type { Product } from "@/lib/data";
import { useCart } from "@/lib/cart";

interface ProductCardProps {
  product: Product;
  variant?: "horizontal" | "vertical";
}

export function ProductCard({ product, variant = "vertical" }: ProductCardProps) {
  const { addToCart, triggerFlyToCart, toggleWishlist, isInWishlist } = useCart();
  const imgRef = useRef<HTMLImageElement | null>(null);
  const savingsAmount = product.originalPrice ? product.originalPrice - product.price : 0;
  const inStock = product.inStock !== false;
  const wished = isInWishlist(product.slug);

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.slug, 1);
    triggerFlyToCart({
      imageSrc: product.image,
      productName: product.name,
      sourceEl: imgRef.current ?? e.currentTarget,
    });
  };
  const handleWish = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.slug);
  };

  if (variant === "horizontal") {
    return (
      <div className="relative flex gap-4 rounded-xl bg-card border border-border p-3 hover:shadow-md transition-shadow overflow-hidden">
        {product.badge && (
          <span
            className={`absolute top-2 right-2 z-10 text-[10px] font-semibold px-2 py-0.5 rounded-full ${
              product.badge === "offered"
                ? "bg-badge-offer text-primary-foreground"
                : product.badge === "best-selling"
                  ? "bg-badge-best text-primary-foreground"
                  : "bg-badge-new text-primary-foreground"
            }`}
          >
            {product.badge === "offered" ? "Offered Items" : product.badge === "best-selling" ? "Best Selling" : "New Arrival"}
          </span>
        )}
        <Link to="/products/$slug" params={{ slug: product.slug }} className="w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
          <img ref={imgRef} src={product.image} alt={product.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
        </Link>
        <div className="flex flex-col justify-between flex-1 min-w-0">
          <Link to="/products/$slug" params={{ slug: product.slug }}>
            <h3 className="font-semibold text-foreground text-sm line-clamp-2 hover:text-primary">{product.name}</h3>
          </Link>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-price font-bold text-lg">৳{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-price-old text-sm line-through">৳{product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          {savingsAmount > 0 && (
            <span className="inline-block bg-save/10 text-save text-xs font-medium px-2 py-0.5 rounded mt-1 w-fit">
              Save ৳{savingsAmount}
            </span>
          )}
          <div className="flex gap-2 mt-2">
            <button
              onClick={handleAdd}
              className="flex-1 rounded-md border border-border py-1.5 text-xs font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
            >
              Add To Cart
            </button>
            <button
              onClick={handleAdd}
              className="flex-1 rounded-md bg-primary py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Buy now
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex-shrink-0 w-[170px] sm:w-auto rounded-xl bg-card border border-border overflow-hidden hover:shadow-md transition-shadow group">
      {product.discount && (
        <span className="absolute top-2 left-2 z-10 bg-primary text-primary-foreground text-[10px] font-semibold px-2 py-0.5 rounded">
          Save {product.discount}
        </span>
      )}
      {product.badge && (
        <span
          className={`absolute top-2 right-2 z-10 text-[10px] font-semibold px-2 py-0.5 rounded-full ${
            product.badge === "offered"
              ? "bg-badge-offer text-primary-foreground"
              : product.badge === "best-selling"
                ? "bg-badge-best text-primary-foreground"
                : "bg-badge-new text-primary-foreground"
          }`}
        >
          {product.badge === "offered" ? "Offered" : product.badge === "best-selling" ? "Best" : "New"}
        </span>
      )}
      <button
        onClick={handleWish}
        aria-label="Add to wishlist"
        className={`absolute bottom-[88px] right-2 z-20 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-colors ${
          wished ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:text-primary"
        }`}
      >
        <Heart size={14} fill={wished ? "currentColor" : "none"} />
      </button>
      <Link to="/products/$slug" params={{ slug: product.slug }} className="block">
        <div className="aspect-square overflow-hidden bg-muted">
          <img
            ref={imgRef}
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-3 pb-0">
          <h4 className="text-sm font-medium text-foreground line-clamp-2 min-h-[2.5rem]">{product.name}</h4>
          <div className="flex items-center gap-2 mt-1.5">
            <span className="text-price font-bold">৳{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-price-old text-xs line-through">৳{product.originalPrice.toLocaleString()}</span>
            )}
          </div>
        </div>
      </Link>
      <div className="p-3 pt-2">
        {inStock ? (
          <button
            onClick={handleAdd}
            className="w-full flex items-center justify-center gap-1.5 rounded-md border border-border py-1.5 text-xs font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
          >
            <ShoppingCart size={14} />
            Add To Cart
          </button>
        ) : (
          <button disabled className="w-full rounded-md bg-muted py-1.5 text-xs font-medium text-muted-foreground cursor-not-allowed">
            Stock Out
          </button>
        )}
      </div>
    </div>
  );
}
