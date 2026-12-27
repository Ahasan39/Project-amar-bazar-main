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
   * Publicly embeddable YouTube video ID for `youtube-nocookie.com/embed/<id>`.
   * Currently populated with temporary public food/grocery stand-in videos for live playback testing;
   * replace with official SaudaGhor campaign video IDs when published.
   */
  youtubeId?: string;
  /**
   * Optional direct MP4/WebM URL (or Vite-imported local video asset) for HTML5 playback.
   */
  videoUrl?: string;
  caption: string;
  /** Marks sample/temporary placeholder entries until replaced with official SaudaGhor footage. */
  isSample: boolean;
  /** Explicit flag indicating this entry's video/copy should be swapped for final SaudaGhor media. */
  needsReplacement: boolean;
}

/**
 * Temporary SaudaGhor Brand Ambassador video fixtures using verified publicly embeddable
 * YouTube videos (Bangladeshi mustard oil, Sundarban honey, organic pantry staples, and Ajwa dates)
 * so modal playback can be genuinely tested today.
 *
 * NOTE: These are NOT official SaudaGhor endorsements. Swap `youtubeId`, `title`, `ambassadorName`,
 * `thumbnail`, and set `isSample: false` / `needsReplacement: false` once SaudaGhor's official
 * campaign videos are ready.
 */
export const brandAmbassadorVideos: BrandAmbassadorVideo[] = [
  {
    id: "saudaghor-mustard-oil-story",
    title: "Cold-Pressed Deshi Mustard Oil — From Mill to Kitchen",
    ambassadorName: "Featured Story · Rupgonj TV (Temp Stand-in)",
    role: "Temporary Campaign Preview",
    date: "12/07/2026",
    duration: "02:15",
    thumbnail: hero1,
    // Temporary stand-in: Traditional wood-pressed mustard oil mill in Bangladesh (replace with SaudaGhor video)
    youtubeId: "FscI1HkHKOY",
    caption:
      "Temporary stand-in video showcasing traditional wood-pressed mustard oil extraction in Bangladesh. Replace with SaudaGhor's official campaign video.",
    isSample: true,
    needsReplacement: true,
  },
  {
    id: "saudaghor-sundarban-honey",
    title: "Inside Pure Sundarban Honey Collection",
    ambassadorName: "Featured Story · Tareque Imtiaze (Temp Stand-in)",
    role: "Temporary Campaign Preview",
    date: "04/06/2026",
    duration: "01:48",
    thumbnail: hero3,
    // Temporary stand-in: Sundarban raw honey harvesting (replace with SaudaGhor video)
    youtubeId: "4ObPEVY5OgI",
    caption:
      "Temporary stand-in video highlighting wild Sundarban honey collection in Bangladesh. Replace with SaudaGhor's official campaign video.",
    isSample: true,
    needsReplacement: true,
  },
  {
    id: "saudaghor-pantry-essentials",
    title: "Desi Ghee, Wild Honey & Cold-Pressed Pantry Staples",
    ambassadorName: "Featured Story · Natural Pantry (Temp Stand-in)",
    role: "Temporary Campaign Preview",
    date: "24/05/2026",
    duration: "02:32",
    thumbnail: hero2,
    // Temporary stand-in: Desi cow ghee, wild honey, jaggery & mustard oil showcase (replace with SaudaGhor video)
    youtubeId: "PB0qXTz0fVk",
    caption:
      "Temporary stand-in video featuring traditional ghee, wild honey, and cold-pressed mustard oil. Replace with SaudaGhor's official campaign video.",
    isSample: true,
    needsReplacement: true,
  },
  {
    id: "saudaghor-traditional-craft",
    title: "Traditional Bangladeshi Mustard Oil Craftsmanship",
    ambassadorName: "Featured Story · Made In Local (Temp Stand-in)",
    role: "Temporary Campaign Preview",
    date: "10/05/2026",
    duration: "01:55",
    thumbnail: mid1,
    // Temporary stand-in: Traditional mustard oil making process in Bangladesh (replace with SaudaGhor video)
    youtubeId: "JhrRWhQ_4N0",
    caption:
      "Temporary stand-in video exploring rustic cold-pressed oil craftsmanship in Bangladesh. Replace with SaudaGhor's official campaign video.",
    isSample: true,
    needsReplacement: true,
  },
  {
    id: "saudaghor-nuts-and-dates",
    title: "Ajwa Dates Harvesting & Health Benefits",
    ambassadorName: "Featured Story · Dates Harvest (Temp Stand-in)",
    role: "Temporary Campaign Preview",
    date: "28/04/2026",
    duration: "02:04",
    thumbnail: mid2,
    // Temporary stand-in: Ajwa dates harvesting and benefits (replace with SaudaGhor video)
    youtubeId: "pTGe_OizAQs",
    caption:
      "Temporary stand-in video covering Ajwa dates harvesting and natural nutrition. Replace with SaudaGhor's official campaign video.",
    isSample: true,
    needsReplacement: true,
  },
];
