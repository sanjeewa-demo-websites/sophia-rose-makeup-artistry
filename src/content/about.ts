import { homepageImageSlots, portfolioItems, type ImageSlot } from "./home";

export const aboutImages = {
  portrait: homepageImageSlots[1],
  studio: {
    id: "studio-session",
    path: "/images/about/studio-session.webp",
    alt: "Makeup artist gently applying makeup to a client in a warm, sunlit studio",
    aspectRatio: "4:3",
  },
  detail: portfolioItems[5],
} as const satisfies Record<string, ImageSlot>;

/** Editorial demonstration copy; replace with verified artist information before launch. */
export const about = {
  title: "Meet Sophia Rose",
  description: "Meet the creative philosophy behind Sophia Rose Makeup Artistry: a personal, considered approach to bridal, soft glam and editorial beauty.",
  hero: {
    eyebrow: "Behind the artistry",
    title: "A softer kind",
    accent: "of beauty.",
    intro: "Hi, I’m Sophia. I believe makeup should feel like an extension of who you are — not a transformation into someone else.",
  },
  story: {
    title: "The person behind",
    accent: "the brush.",
    paragraphs: [
      "My love of beauty begins with the little things: the way light catches skin, a beautifully blended shadow, the softness of a perfectly chosen lip colour.",
      "For me, makeup is not about hiding what makes you unique. It is about noticing those details and bringing them to life with intention. The quiet moments of preparation matter just as much as the finished look.",
      "Whether you are getting ready for your wedding, a special evening or an editorial moment, I want the experience to feel personal, unhurried and truly yours.",
    ],
  },
  quote: "Beauty isn’t about becoming someone new. It’s about feeling more like yourself.",
  values: [
    { number: "01", title: "Individuality first", description: "Every face tells its own story. Your features, skin, preferences and personality shape the look, not a one-size-fits-all idea of beauty." },
    { number: "02", title: "Considered details", description: "Thoughtful colour, beautiful textures and careful blending. The smallest choices can make the greatest difference to how a look feels." },
    { number: "03", title: "A calm experience", description: "Beauty is as much about feeling comfortable as it is about the result. Space to relax, collaborate and enjoy your own moment." },
  ],
  studio: {
    title: "In the quiet",
    accent: "details.",
    description: "From the first conversation to the final touch, the process is about listening, observing and creating together. An expressive editorial finish or the lightest bridal glow — each look has its own character.",
  },
} as const;
