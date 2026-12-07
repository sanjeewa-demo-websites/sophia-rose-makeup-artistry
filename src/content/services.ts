import { homepageImageSlots, type ImageSlot } from "./home";

export type ServiceFeature = {
  id: string;
  number: string;
  title: string;
  descriptor: string;
  description: string;
  occasions: string;
  highlights: readonly string[];
  image: ImageSlot;
  inquiryLabel: string;
  secondaryLink?: { href: string; label: string };
};

export const serviceHero: ImageSlot = {
  id: "services-editorial-hero",
  path: "/images/services/editorial-hero.webp",
  alt: "Warm bronze soft glam makeup with luminous skin and rose-brown lips",
  aspectRatio: "3:2",
};

/** Example service catalogue; confirm scope and policies with the real artist before launch. */
export const serviceFeatures: readonly ServiceFeature[] = [
  {
    id: "bridal",
    number: "01",
    title: "Bridal makeup",
    descriptor: "For a day you'll always remember.",
    description: "A timeless, thoughtfully tailored look that feels effortlessly you. From soft, glowing skin to refined definition, bridal artistry is about creating a sense of confidence and calm on a momentous day.",
    occasions: "Weddings · Engagements · Bridal portraits",
    highlights: ["Personalised look planning", "Skin preparation and complexion finish", "Eye, lip and finishing details", "Trial and wedding-day arrangements by inquiry"],
    image: homepageImageSlots[2],
    inquiryLabel: "Inquire about bridal",
    secondaryLink: { href: "/bridal", label: "Discover the bridal experience" },
  },
  {
    id: "soft-glam",
    number: "02",
    title: "Soft glam",
    descriptor: "A little extra, beautifully understated.",
    description: "A polished, luminous makeup look for those moments when you want to feel especially like yourself. Soft definition, seamless colour and a finish that complements your features and the occasion.",
    occasions: "Celebrations · Evenings · Special occasions",
    highlights: ["Look tailored to your occasion and style", "Luminous or softly matte complexion", "Delicate eye definition and blended colour", "Thoughtful finishing touches"],
    image: homepageImageSlots[3],
    inquiryLabel: "Inquire about soft glam",
  },
  {
    id: "editorial",
    number: "03",
    title: "Editorial artistry",
    descriptor: "Beauty with a point of view.",
    description: "An expressive approach to beauty for visual storytelling. From minimal, skin-focused looks to sculptural colour and creative finishes, the artistry is shaped around the concept and mood of the shoot.",
    occasions: "Fashion · Beauty shoots · Creative projects",
    highlights: ["Collaborative mood and look development", "Makeup tailored to the visual brief", "Refined or expressive editorial finishes", "Shoot requirements discussed in advance"],
    image: homepageImageSlots[4],
    inquiryLabel: "Inquire about editorial",
  },
];

export const servicePage = {
  title: "Makeup Services",
  description: "Explore Sophia Rose's considered bridal, soft glam and editorial makeup artistry, with personalised looks and a thoughtful inquiry journey.",
  process: [
    { number: "01", title: "Share your vision", description: "Tell me about the occasion, date, inspiration and the feeling you want your makeup to capture." },
    { number: "02", title: "Make it yours", description: "Discuss preferences, the desired finish, timing and the details that shape your individual look." },
    { number: "03", title: "Plan your moment", description: "Confirm the service scope, availability and any arrangements together before the occasion." },
  ],
  faqs: [
    { question: "How do I choose the right service?", answer: "Bridal makeup is designed around wedding celebrations, soft glam around personal occasions and editorial artistry around a creative brief. If you are unsure, describe your occasion in your inquiry." },
    { question: "Can I request a specific makeup look?", answer: "Absolutely — inspiration, your preferred finish and colours are useful starting points. The look can be tailored to your features and the tone of your occasion." },
    { question: "Can I arrange a bridal trial?", answer: "Include a trial request when discussing your wedding. Availability, timing and the scope of a trial should be confirmed with the artist as part of your arrangements." },
    { question: "How much will my makeup service cost?", answer: "Pricing depends on the service, timing and individual requirements. Share your event details so a tailored quote can be discussed. This demonstration does not display confirmed rates." },
    { question: "What details should I include in my inquiry?", answer: "Your preferred service, event date, location, approximate number of people and any style inspiration will help shape the initial conversation. The current inquiry form is a demo and does not send or save information." },
  ],
} as const;
