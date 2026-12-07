/** Replace this typed local configuration with a CMS adapter in a later phase. */
export const site = {
  name: "Sophia Rose Makeup Artistry",
  artistName: "Sophia Rose",
  descriptor: "Makeup Artistry",
  tagline: "Timeless beauty, naturally yours.",
  description:
    "A luxury makeup artistry portfolio for bridal, soft glam, and editorial beauty.",
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Bridal", href: "/bridal" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
