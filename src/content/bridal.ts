import type { ImageSlot } from "./home";
import { collection } from "./portfolio";

export const bridalHero: ImageSlot = {
  id: "bridal-wedding-morning",
  path: "/images/bridal/wedding-morning.webp",
  alt: "Bride in an ivory satin gown and sheer veil in a softly sunlit room",
  aspectRatio: "3:2",
};

export const bridalPreparation: ImageSlot = {
  id: "bridal-final-touches",
  path: "/images/bridal/final-touches.webp",
  alt: "Bride in a cream silk robe receiving finishing makeup touches with a brush",
  aspectRatio: "3:4",
};

export const bridalLooks = collection.filter(look => look.category === "Bridal");

export const bridalPage = {
  title: "Bridal Makeup & Wedding Experience",
  description: "Discover a thoughtful bridal makeup experience, from your first consultation and trial planning to the finishing touches on your wedding day.",
  elements: [
    { number: "01", title: "A look that feels like you", description: "A considered approach to colour, complexion and definition, inspired by your features, dress and wedding vision." },
    { number: "02", title: "Time to make it personal", description: "Discuss a trial, your preferred finish and any sensitivities or product preferences before the celebration." },
    { number: "03", title: "A calm, considered morning", description: "Plan preparation, finishing details and the makeup schedule around the moments that matter." },
  ],
  journey: [
    { number: "01", label: "The beginning", title: "Your first inquiry", description: "Share your wedding date, venue, style inspiration and approximate number of people. Begin a conversation about availability and your vision." },
    { number: "02", label: "Before the day", title: "The consultation", description: "Explore your preferred finish, colours, skin needs and dress details. Discuss arranging a trial and confirm the service scope." },
    { number: "03", label: "The final details", title: "A little planning", description: "Agree on the getting-ready location, preparation schedule and any bridal party requests, so expectations are clear before the wedding." },
    { number: "04", label: "Your wedding day", title: "Your moment", description: "Settle into the morning, enjoy the makeup experience and take time for those final touches before stepping into your celebration." },
  ],
  faqs: [
    { question: "When should I inquire about my wedding?", answer: "Once your date and location are known, it's a good time to inquire. Availability and timing need to be confirmed before any booking is made." },
    { question: "Can we arrange a bridal makeup trial?", answer: "A trial is an opportunity to explore your desired style and discuss how the look feels on you. Ask about trial availability, timing and pricing in your initial inquiry." },
    { question: "Can I include my bridesmaids or family?", answer: "Share the number of people who may need makeup, along with your getting-ready schedule. Bridal party arrangements depend on availability, timing and the agreed service scope." },
    { question: "What if I prefer very natural makeup?", answer: "Your preferences shape the experience. Bring inspiration that reflects the finish, colours and level of definition you feel comfortable with, from barely-there beauty to softly refined glam." },
    { question: "Can I request makeup at my venue?", answer: "Include the getting-ready address or venue in your inquiry. Travel, access, timing and any travel fees should be discussed and confirmed before booking." },
    { question: "How are pricing and booking confirmed?", answer: "A tailored quote and availability should be confirmed with the artist based on your requirements. No booking or payment is taken through this demonstration website." },
  ],
} as const;
