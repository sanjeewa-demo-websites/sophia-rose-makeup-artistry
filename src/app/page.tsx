import { createPageMetadata } from "@/lib/metadata";
import { Hero } from "@/components/home/hero";
import { ArtistIntroduction } from "@/components/home/artist-introduction";
import { SignatureServices } from "@/components/home/signature-services";

import { SelectedPortfolio } from "@/components/home/selected-portfolio";
import { Experience } from "@/components/home/experience";
import { Testimonials } from "@/components/home/testimonials";
import { Booking } from "@/components/home/booking";

export const metadata = createPageMetadata({ title: "Sophia Rose Makeup Artistry | Bridal, Soft Glam & Editorial", description: "Discover Sophia Rose Makeup Artistry, a luxury editorial beauty portfolio featuring bridal makeup, soft glam and fashion-inspired looks.", path: "/", home: true });

export default function Home() {
  return (
    <>
        <Hero />
        <ArtistIntroduction />
        <SignatureServices />
        <SelectedPortfolio />
        <Experience />
        <Testimonials />
        <Booking />
    </>
  );
}
