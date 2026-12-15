import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroBanners, sideBanners } from "@/lib/data";

export function HeroBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroBanners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-4">
      <div className="flex gap-3">
        {/* Main Banner */}
        <div className="relative flex-1 overflow-hidden rounded-lg aspect-[2.2/1] min-h-[200px]">
          {heroBanners.map((banner, i) => (
            <div
              key={banner.id}
              className={`absolute inset-0 transition-opacity duration-500 ${i === current ? "opacity-100" : "opacity-0"}`}
            >
              <img
                src={banner.image}
                alt={`Banner ${i + 1}`}
                loading={i === 0 ? "eager" : "lazy"}
                decoding={i === 0 ? "sync" : "async"}
                fetchPriority={i === 0 ? "high" : "low"}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          <button
            onClick={() => setCurrent((p) => (p - 1 + heroBanners.length) % heroBanners.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-card/80 flex items-center justify-center text-foreground hover:bg-card transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => setCurrent((p) => (p + 1) % heroBanners.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-card/80 flex items-center justify-center text-foreground hover:bg-card transition-colors"
          >
            <ChevronRight size={18} />
          </button>
          {/* Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
            {heroBanners.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? "bg-primary" : "bg-card/60"}`}
              />
            ))}
          </div>
        </div>

        {/* Side Banner */}
        <div className="hidden lg:flex flex-col gap-3 w-[280px]">
          {sideBanners.map((banner) => (
            <div key={banner.id} className="flex-1 rounded-lg overflow-hidden">
              <img
                src={banner.image}
                alt="Promo"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
