/** Content and image slots for future sections. No fictional credentials or reviews. */
export type ImageSlot = {
  id: string;
  path: string;
  alt: string;
  aspectRatio: "3:4" | "4:5" | "4:3";
};

export const homepageImageSlots = [
  { id: "hero", path: "/images/home/hero.webp", alt: "Soft glam bridal beauty portrait", aspectRatio: "3:4" },
  { id: "artist", path: "/images/home/artist.webp", alt: "Makeup artist at work in a studio", aspectRatio: "4:5" },
  { id: "bridal", path: "/images/home/bridal.webp", alt: "Elegant bridal makeup look", aspectRatio: "3:4" },
  { id: "soft-glam", path: "/images/home/soft-glam.webp", alt: "Soft glam makeup look", aspectRatio: "3:4" },
  { id: "editorial", path: "/images/home/editorial.webp", alt: "Editorial makeup look", aspectRatio: "3:4" },
] as const satisfies readonly ImageSlot[];

export const services = [
  { id: "bridal", name: "Bridal", description: "Timeless makeup for your wedding celebration." },
  { id: "soft-glam", name: "Soft Glam", description: "A polished, natural-looking finish for special occasions." },
  { id: "editorial", name: "Editorial", description: "Creative beauty looks with a considered editorial approach." },
] as const;
