import { Link } from "@tanstack/react-router";
import { categories } from "@/lib/data";

export function FeaturedCategories() {
  // Duplicate the list so the marquee loops seamlessly
  const loop = [...categories, ...categories];
  // Animation duration scales with the number of items for a steady speed
  const durationSec = Math.max(20, categories.length * 3);

  return (
    <section className="mx-auto max-w-7xl px-4 py-6">
      <h2 className="text-xl font-bold text-foreground text-center mb-6">Featured Categories</h2>
      <div className="group relative overflow-hidden">
        {/* Edge fades */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-10 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-10 bg-gradient-to-l from-background to-transparent" />

        <div
          className="flex gap-4 w-max animate-[marquee_var(--marquee-duration)_linear_infinite] group-hover:[animation-play-state:paused]"
          style={{ ["--marquee-duration" as string]: `${durationSec}s` }}
        >
          {loop.map((cat, idx) => (
            <Link
              key={`${cat.id}-${idx}`}
              to="/collections/$slug"
              params={{ slug: cat.slug }}
              className="flex-shrink-0 flex flex-col items-center gap-2 group/item w-[100px]"
            >
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-border group-hover/item:border-primary transition-colors bg-card">
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  decoding="async"
                  width={80}
                  height={80}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xs font-medium text-foreground text-center group-hover/item:text-primary transition-colors">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
