import { Header } from "@/components/home/header";
import { Hero } from "@/components/home/hero";
import { ArtistIntroduction } from "@/components/home/artist-introduction";
import { SignatureServices } from "@/components/home/signature-services";

import { SelectedPortfolio } from "@/components/home/selected-portfolio";
import { Experience } from "@/components/home/experience";
import { Testimonials } from "@/components/home/testimonials";
import { Booking } from "@/components/home/booking";
import { Footer } from "@/components/home/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <ArtistIntroduction />
        <SignatureServices />
        <SelectedPortfolio />
        <Experience />
        <Testimonials />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
