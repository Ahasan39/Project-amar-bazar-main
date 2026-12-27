import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import mid1 from "@/assets/mid-1.jpg";
import mid2 from "@/assets/mid-2.jpg";

export interface BrandAmbassadorVideo {
  id: string;
  title: string;
  ambassadorName: string;
  role: string;
  date: string;
  duration: string;
  thumbnail: string;
  /**
   * Optional YouTube video ID (e.g. "dQw4w9WgXcQ") for live YouTube embed playback.
   * Leave unset on sample entries until real SaudaGhor campaign videos are ready.
   */
  youtubeId?: string;
  /**
   * Optional direct MP4/WebM URL (or Vite-imported local video asset) for HTML5 playback.
   */
  videoUrl?: string;
  caption: string;
  /** Marks placeholder/sample campaign entries clearly until replaced with real footage. */
  isSample: boolean;
}

/**
 * Sample SaudaGhor Brand Ambassador campaign slots.
 * Replace `title`, `ambassadorName`, `thumbnail`, and set `youtubeId` or `videoUrl`
 * with official SaudaGhor campaign videos when published.
 */
export const brandAmbassadorVideos: BrandAmbassadorVideo[] = [
  {
    id: "saudaghor-mustard-oil-story",
    title: "Cold-Pressed Deshi Mustard Oil — From Mill to Kitchen",
    ambassadorName: "SaudaGhor Kitchen Partner",
    role: "Culinary Storyteller (Sample Slot)",
    date: "12/07/2026",
    duration: "02:15",
    thumbnail: hero1,
    caption:
      "Sample campaign preview showcasing how SaudaGhor sources authentic wood-pressed mustard oil and pure pantry essentials for everyday cooking.",
    isSample: true,
  },
  {
    id: "saudaghor-sundarban-honey",
    title: "Inside SaudaGhor's Pure Sundarban Honey Sourcing",
    ambassadorName: "SaudaGhor Community Creator",
    role: "Wellness Creator (Sample Slot)",
    date: "04/06/2026",
    duration: "01:48",
    thumbnail: hero3,
    caption:
      "Sample campaign preview highlighting raw Sundarban honey collection, purity checks, and hygienic jarring for families across Bangladesh.",
    isSample: true,
  },
  {
    id: "saudaghor-pantry-essentials",
    title: "Everyday Pure Groceries With SaudaGhor",
    ambassadorName: "SaudaGhor Home Ambassador",
    role: "Family Lifestyle Host (Sample Slot)",
    date: "24/05/2026",
    duration: "02:32",
    thumbnail: hero2,
    caption:
      "Sample campaign preview featuring honest household staples—honey, dates, spices, and ghee delivered fresh with Cash on Delivery.",
    isSample: true,
  },
  {
    id: "saudaghor-authentic-spices",
    title: "Pure Whole Spices & Traditional Flavors",
    ambassadorName: "SaudaGhor Culinary Host",
    role: "Food Creator (Sample Slot)",
    date: "10/05/2026",
    duration: "01:55",
    thumbnail: mid1,
    caption:
      "Sample campaign preview celebrating vibrant, unadulterated Bangladeshi spices—freshly milled and packed for lasting aroma.",
    isSample: true,
  },
  {
    id: "saudaghor-nuts-and-dates",
    title: "Selecting Premium Nuts, Seeds & Dates for Your Family",
    ambassadorName: "SaudaGhor Nutrition Partner",
    role: "Healthy Living Host (Sample Slot)",
    date: "28/04/2026",
    duration: "02:04",
    thumbnail: mid2,
    caption:
      "Sample campaign preview exploring nutrient-rich dates, almonds, and natural snacks curated for healthy daily routines.",
    isSample: true,
  },
];
