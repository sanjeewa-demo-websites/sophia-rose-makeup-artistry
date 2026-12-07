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
