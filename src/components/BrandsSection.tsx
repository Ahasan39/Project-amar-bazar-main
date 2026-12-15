import { brands } from "@/lib/data";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function BrandsSection() {
  const perPage = 4;
  const pages = Math.ceil(brands.length / perPage);
  const [page, setPage] = useState(0);
  const visible = brands.slice(page * perPage, page * perPage + perPage);

  return (
    <section className="mx-auto max-w-7xl px-4 py-6">
      <div className="flex items-center justify-between mb-4 border-b border-border pb-3">
        <h2 className="text-xl font-bold text-foreground relative">
          Our Brands
          <span className="absolute -bottom-[13px] left-0 h-[3px] w-16 bg-primary rounded-full" />
        </h2>
        <Link to="/brands" className="text-sm font-semibold text-primary hover:underline uppercase tracking-wide flex items-center gap-1">
          See all <ArrowRight size={14} />
        </Link>
      </div>

      {/* Mobile: horizontal scroll */}
      <div className="md:hidden flex gap-3 overflow-x-auto pb-2 -mx-4 px-4" style={{ scrollbarWidth: "none" }}>
        {brands.map((brand) => (
          <Link
            key={brand.id}
            to="/brands"
            className="flex-shrink-0 w-36 h-24 rounded-xl border border-border bg-card flex items-center justify-center p-4 hover:shadow-md hover:border-primary transition-all"
          >
            <img src={brand.image} alt={brand.name} className="max-w-full max-h-full object-contain" />
          </Link>
        ))}
      </div>

      {/* Desktop: 4-per-page grid with pagination dots */}
      <div className="hidden md:block">
        <div className="grid grid-cols-4 gap-4">
          {visible.map((brand) => (
            <Link
              key={brand.id}
              to="/brands"
              className="h-28 rounded-xl border border-border bg-card flex items-center justify-center p-5 hover:shadow-md hover:border-primary transition-all"
            >
              <img src={brand.image} alt={brand.name} className="max-w-full max-h-full object-contain" />
            </Link>
          ))}
          {visible.length < perPage &&
            Array.from({ length: perPage - visible.length }).map((_, i) => (
              <div key={`empty-${i}`} className="h-28" />
            ))}
        </div>
        {pages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-4">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                aria-label={`Go to page ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  page === i ? "w-6 bg-primary" : "w-2 bg-muted-foreground/40 hover:bg-muted-foreground/60"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
