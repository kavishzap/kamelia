/**
 * TikTok gallery — edit URLs here. Short links (vt.tiktok.com) are resolved server-side
 * for thumbnails and embed IDs. Keep videoId in sync when replacing a clip.
 *
 * Seven cards — one unique short link per tile (order matches gallery left-to-right / rows).
 */
export type TikTokGalleryItem = {
  id: string;
  url: string;
  title: string;
  subtitle: string;
  videoId?: string;
  /** Top-right rail — small caps label */
  season?: string;
  /** Gold year in both rails */
  year?: string;
  /** Bottom-right rail — short piece name */
  piece?: string;
  /** Copy shown under the card (Lando-style caption) */
  description?: string;
};

export const tiktokGalleryItems: TikTokGalleryItem[] = [
  {
    id: "tt-1",
    url: "https://vt.tiktok.com/ZS9cvux4Q/",
    videoId: "7635305717544602888",
    title: "Floral moment I",
    subtitle: "Kamellia on TikTok",
    season: "Install",
    year: "2025",
    piece: "Arch study",
    description: "Layered arch with garden roses, orchid lines, and soft uplighting for the vow exchange.",
  },
  {
    id: "tt-2",
    url: "https://vt.tiktok.com/ZS9cvuHmT/",
    videoId: "7582217412796239115",
    title: "Floral moment II",
    subtitle: "Kamellia on TikTok",
    season: "Reception",
    year: "2025",
    piece: "Candle aisle",
    description: "Taper corridor with mirrored runners, low florals, and warm candle halos for guest arrival.",
  },
  {
    id: "tt-3",
    url: "https://vt.tiktok.com/ZS9cva86N/",
    videoId: "7637757385766915346",
    title: "Floral moment III",
    subtitle: "Kamellia on TikTok",
    season: "Mandap",
    year: "2024",
    piece: "Gold canopy",
    description: "Traditional mandap frame with marigold density, brass accents, and ceiling jasmine strands.",
  },
  {
    id: "tt-4",
    url: "https://vt.tiktok.com/ZS9cvVuT1/",
    videoId: "7633031176231341319",
    title: "Floral moment IV",
    subtitle: "Kamellia on TikTok",
    season: "Install",
    year: "2025",
    piece: "Entrance",
    description: "Statement entrance tunnel — hydrangea massing, brass lanterns, and directional aisle lighting.",
  },
  {
    id: "tt-5",
    url: "https://vt.tiktok.com/ZS9cv9emW/",
    videoId: "7546312694798863672",
    title: "Floral moment V",
    subtitle: "Kamellia on TikTok",
    season: "Private",
    year: "2025",
    piece: "Tablescape",
    description: "Editorial tablescape: bud vases, torn silk runners, and tonal blush-to-champagne stem palette.",
  },
  {
    id: "tt-6",
    url: "https://vt.tiktok.com/ZS9cvftCt/",
    videoId: "7536904892489714949",
    title: "Floral moment VI",
    subtitle: "Kamellia on TikTok",
    season: "Corporate",
    year: "2024",
    piece: "Lobby",
    description: "Brand-forward lobby moment — structural green lines, white phalaenopsis, and low maintenance strike.",
  },
  {
    id: "tt-7",
    url: "https://vt.tiktok.com/ZS9cvyhyf/",
    videoId: "7525006976640650552",
    title: "Floral moment VII",
    subtitle: "Kamellia on TikTok",
    season: "Install",
    year: "2025",
    piece: "Ceiling",
    description: "Suspended floral ceiling with mixed heights, crystal drops, and controlled weight engineering.",
  },
];
