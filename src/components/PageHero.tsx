import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  title: string;
  breadcrumbs?: Array<{ label: string; to?: string }>;
}

export function PageHero({ title, breadcrumbs = [] }: PageHeroProps) {
  return (
    <section className="bg-muted border-b border-border">
      <div className="mx-auto max-w-7xl px-4 py-6 lg:py-10">
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground">{title}</h1>
        <nav className="mt-2 flex items-center gap-1 text-xs text-muted-foreground flex-wrap">
          <Link to="/" className="hover:text-primary">Home</Link>
          {breadcrumbs.map((b, idx) => (
            <span key={idx} className="flex items-center gap-1">
              <ChevronRight size={12} />
              {b.to ? (
                <Link to={b.to} className="hover:text-primary">{b.label}</Link>
              ) : (
                <span className="text-foreground">{b.label}</span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </section>
  );
}
