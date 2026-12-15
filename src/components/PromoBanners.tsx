import { midBanners } from "@/lib/data";

export function PromoBanners() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {midBanners.map((banner) => (
          <a key={banner.id} href="#" className="block rounded-xl overflow-hidden hover:opacity-90 transition-opacity">
            <img src={banner.image} alt="Promo" className="w-full h-auto object-cover" />
          </a>
        ))}
      </div>
    </section>
  );
}
