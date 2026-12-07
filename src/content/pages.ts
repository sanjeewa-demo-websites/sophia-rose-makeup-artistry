import { portfolioItems, type ImageSlot } from "./home";

type PageLink = { label: string; href: string; description: string };
export type EditorialPageContent = {
  label: string;
  title: string;
  accent: string;
  description: string;
  image: ImageSlot;
  note: string;
  primary: PageLink;
  related: readonly PageLink[];
};

/** Real routes, with curated introductory content until each page's dedicated phase. */
export const pages = {
  bridal: {
    label: "The bridal experience",
    title: "For the day",
    accent: "that is yours.",
    description: "A calm, personal beauty experience for your wedding celebration, with a timeless approach to makeup that still feels like you.",
    image: portfolioItems[0],
    note: "The wedding edit · 04",
    primary: { label: "Explore the experience", href: "/#experience", description: "Get acquainted with the makeup experience." },
    related: [
      { label: "Bridal inspiration", href: "/portfolio", description: "Discover the illustrative beauty collection." },
      { label: "Discuss your wedding", href: "/contact", description: "Begin planning your beauty experience." },
    ],
  },
  contact: {
    label: "Let's connect",
    title: "Something",
    accent: "beautiful awaits.",
    description: "Share the occasion, the atmosphere and the beauty look you have in mind. Every great makeup experience begins with a conversation.",
    image: portfolioItems[1],
    note: "The conversation · 05",
    primary: { label: "Open demo inquiry", href: "/#contact", description: "The current form is a preview and sends no information." },
    related: [
      { label: "Discover services", href: "/services", description: "Explore the signature styles before getting in touch." },
      { label: "Bridal experience", href: "/bridal", description: "Thinking about your wedding day?" },
    ],
  },
} as const satisfies Record<string, EditorialPageContent>;

export type EditorialPageKey = keyof typeof pages;
