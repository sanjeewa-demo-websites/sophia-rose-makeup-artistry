/** Content and image slots for future sections. No fictional credentials or reviews. */
export type ImageSlot = {
  id: string;
  path: string;
  alt: string;
  aspectRatio: "3:4" | "4:5" | "4:3" | "3:2";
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

export type PortfolioCategory = "Bridal" | "Soft Glam" | "Editorial";
export type PortfolioItem = ImageSlot & { title: string; category: PortfolioCategory };

export const portfolioItems = [
  { id: "gallery-01", title: "Quiet radiance", category: "Bridal", path: "/images/home/gallery-01.webp", alt: "Bride with a sheer veil, delicate blush and natural pink lip", aspectRatio: "3:4" },
  { id: "gallery-02", title: "Bronze and silk", category: "Soft Glam", path: "/images/home/gallery-02.webp", alt: "Beauty portrait with softly smoked bronze eyes and glossy neutral lips", aspectRatio: "3:4" },
  { id: "gallery-03", title: "The soft edit", category: "Soft Glam", path: "/images/home/gallery-03.webp", alt: "Soft glam portrait with warm champagne eyeshadow and dusty rose lipstick", aspectRatio: "3:4" },
  { id: "gallery-04", title: "Modern statement", category: "Editorial", path: "/images/home/gallery-04.webp", alt: "Editorial portrait with sculptural eyeliner and burgundy lipstick", aspectRatio: "3:4" },
  { id: "gallery-05", title: "A romantic morning", category: "Bridal", path: "/images/home/gallery-05.webp", alt: "Bridal portrait with gently shimmering eyeshadow and rose lipstick", aspectRatio: "3:4" },
  { id: "gallery-06", title: "In the details", category: "Editorial", path: "/images/home/gallery-06.webp", alt: "Freckled model in profile with warm brown eye makeup and a gold accent", aspectRatio: "3:4" },
] as const satisfies readonly PortfolioItem[];

export const experienceSteps = [
  { id: "01", title: "Let's get to know you", description: "We begin with your vision, the occasion and the details that make it yours. Together, we find a direction that feels right." },
  { id: "02", title: "Make it personal", description: "A considered approach to skin, colour and texture, shaped around your features and the feeling you want to capture." },
  { id: "03", title: "Enjoy your moment", description: "Take a breath and settle in. It's your time to feel comfortable, confident and beautifully yourself." },
] as const;
