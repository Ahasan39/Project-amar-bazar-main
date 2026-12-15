import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { useIsMobile } from "@/hooks/use-mobile";

export function TestimonialsSection() {
  const isMobile = useIsMobile();
  const visible = isMobile ? 1 : 3;
  const total = testimonials.length;
  const pages = Math.max(1, total - visible + 1);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  // Reset when visible count changes (responsive)
  useEffect(() => {
    setCurrent((c) => Math.min(c, pages - 1));
  }, [pages]);

  // Auto-advance
  useEffect(() => {
    if (paused || pages <= 1) return;
    const id = setInterval(() => {
      setCurrent((p) => (p + 1) % pages);
    }, 4000);
    return () => clearInterval(id);
  }, [paused, pages]);

  const slideStyle = useMemo(
    () => ({
      transform: `translateX(-${current * (100 / visible)}%)`,
    }),
    [current, visible],
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <h2 className="text-xl font-bold text-foreground text-center mb-6">What Our Customers Say</h2>
      <div
        className="relative"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <button
          aria-label="Previous testimonial"
          onClick={() => setCurrent((p) => (p - 1 + pages) % pages)}
          className="absolute -left-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-card shadow-md flex items-center justify-center text-foreground hover:text-primary transition-colors"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out items-stretch"
            style={slideStyle}
          >
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="px-2 shrink-0"
                style={{ width: `${100 / visible}%` }}
              >
                <div className="rounded-xl bg-card border border-border p-5 flex flex-col h-full">
                  <Quote size={24} className="text-primary/30 mb-3" />
                  <p className="text-sm text-muted-foreground flex-1 leading-relaxed">{t.text}</p>
                  <div className="flex items-center gap-3 mt-4 pt-4 border-t border-border">
                    <img
                      src={t.image}
                      alt={t.name}
                      loading="lazy"
                      decoding="async"
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">{t.name}</h4>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          aria-label="Next testimonial"
          onClick={() => setCurrent((p) => (p + 1) % pages)}
          className="absolute -right-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-card shadow-md flex items-center justify-center text-foreground hover:text-primary transition-colors"
        >
          <ChevronRight size={20} />
        </button>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-5">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all ${
                i === current ? "w-6 bg-primary" : "w-2 bg-border"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
