import type { ImageSlot } from "./home";

export const contactImage: ImageSlot = {
  id: "contact-studio-details",
  path: "/images/contact/studio-details.webp",
  alt: "Makeup brushes and a neutral powder compact on a softly lit dressing table",
  aspectRatio: "3:2",
};

export const contactPage = {
  title: "Contact & Booking Inquiries",
  description: "Begin planning your bridal, soft glam or editorial makeup experience with Sophia Rose. Explore the sample booking inquiry and the details to prepare.",
  steps: [
    { number: "01", title: "Share your details", description: "Tell me about your occasion, preferred makeup style and event plans." },
    { number: "02", title: "Discuss your vision", description: "Explore the service, timings and your desired look in a personal conversation." },
    { number: "03", title: "Confirm the details", description: "Agree on availability, the quote and arrangements before a booking is confirmed." },
  ],
  faqs: [
    { question: "What if my event date is not confirmed?", answer: "You can leave the date blank and use the message field to describe your preferred timeframe." },
    { question: "Can I inquire for more than one person?", answer: "Yes. Include the approximate number of people and any timing requirements so the scope can be discussed." },
    { question: "Does completing the form reserve a date?", answer: "No. This is a demonstration form, not a live booking or availability calendar. Nothing is sent, stored or reserved." },
  ],
} as const;
