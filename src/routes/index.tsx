import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import { PageLayout } from "@/components/PageLayout";
import { HeroBanner } from "@/components/HeroBanner";
import { FeaturedCategories } from "@/components/FeaturedCategories";
import heroLcp from "@/assets/hero-1.jpg";
import { honeyProducts, dateProducts, cookingProducts, organicProducts } from "@/lib/data";

const TopSellingProducts = lazy(() =>
  import("@/components/TopSellingProducts").then((m) => ({ default: m.TopSellingProducts })),
);
const BrandsSection = lazy(() =>
  import("@/components/BrandsSection").then((m) => ({ default: m.BrandsSection })),
);
const ProductSection = lazy(() =>
  import("@/components/ProductSection").then((m) => ({ default: m.ProductSection })),
);
const PromoBanners = lazy(() =>
  import("@/components/PromoBanners").then((m) => ({ default: m.PromoBanners })),
);
const BrandAmbassadorsSection = lazy(() =>
  import("@/components/BrandAmbassadorsSection").then((m) => ({
    default: m.BrandAmbassadorsSection,
  })),
);
const TestimonialsSection = lazy(() =>
  import("@/components/TestimonialsSection").then((m) => ({ default: m.TestimonialsSection })),
);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SaudaGhor — Authentic Grocery Delivered" },
      {
        name: "description",
        content:
          "SaudaGhor — your trusted online grocery store for authentic, pure, and organic food products. Honey, dates, spices, oil & ghee delivered to your doorstep.",
      },
      { property: "og:title", content: "SaudaGhor — Authentic Grocery Delivered" },
      {
        property: "og:description",
        content:
          "Your trusted online grocery store for authentic, pure, and organic food products.",
      },
    ],
    links: [
      {
        rel: "preload",
        as: "image",
        href: heroLcp,
        fetchPriority: "high",
      } as React.DetailedHTMLProps<React.LinkHTMLAttributes<HTMLLinkElement>, HTMLLinkElement>,
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <PageLayout>
      <HeroBanner />
      <FeaturedCategories />
      <Suspense fallback={<div className="min-h-[360px]" aria-hidden="true" />}>
        <TopSellingProducts />
      </Suspense>
      <Suspense fallback={<div className="min-h-[240px]" aria-hidden="true" />}>
        <BrandsSection />
        <ProductSection
          title="All Natural Honey"
          products={honeyProducts}
          viewAllLink="/collections/honey"
        />
        <ProductSection
          title="Premium Dates"
          products={dateProducts}
          viewAllLink="/collections/dates"
        />
        <PromoBanners />
        <ProductSection
          title="Cooking Essentials"
          products={cookingProducts}
          viewAllLink="/collections/oil-ghee"
        />
        <ProductSection
          title="Just For You"
          products={honeyProducts.slice(0, 6).concat(cookingProducts.slice(0, 4))}
          viewAllLink="/shop"
        />
        <ProductSection
          title="Organic Certified"
          products={organicProducts}
          viewAllLink="/collections/organic"
        />
      </Suspense>
      <div className="below-fold-defer">
        <Suspense fallback={<div className="min-h-[420px]" aria-hidden="true" />}>
          <BrandAmbassadorsSection />
        </Suspense>
      </div>
      <div className="below-fold-defer">
        <Suspense fallback={<div className="min-h-[300px]" aria-hidden="true" />}>
          <TestimonialsSection />
        </Suspense>
      </div>
    </PageLayout>
  );
}
