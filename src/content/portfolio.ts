import { homepageImageSlots, portfolioItems, type PortfolioItem } from "./home";

export const portfolioHero = homepageImageSlots[4];

export const portfolioFilters = ["All looks", "Bridal", "Soft Glam", "Editorial"] as const;
export type PortfolioFilter = (typeof portfolioFilters)[number];

const newLooks = [
  { id: "gallery-07", title: "A veil of light", category: "Bridal", path: "/images/portfolio/veil-of-light.webp", alt: "Bridal portrait with peach blush, gold eyeshadow and an ivory veil", aspectRatio: "3:4" },
  { id: "gallery-08", title: "Golden hour", category: "Soft Glam", path: "/images/portfolio/golden-hour.webp", alt: "Soft bronze makeup with luminous deep brown skin and a glossy rose-brown lip", aspectRatio: "3:4" },
  { id: "gallery-09", title: "A line of colour", category: "Editorial", path: "/images/portfolio/line-of-colour.webp", alt: "Editorial beauty portrait with precise burgundy eyeliner and a muted crimson lip", aspectRatio: "3:4" },
] as const satisfies readonly PortfolioItem[];

export const collection: readonly PortfolioItem[] = [
  newLooks[0], portfolioItems[1], portfolioItems[3],
  portfolioItems[0], newLooks[1], portfolioItems[5],
  portfolioItems[4], portfolioItems[2], newLooks[2],
];

export const portfolioDescription = "Explore a curated collection of bridal, soft glam and editorial beauty inspiration, celebrating individuality through colour, light and texture.";
