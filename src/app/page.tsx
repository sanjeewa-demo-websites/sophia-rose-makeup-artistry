import { Header } from "@/components/home/header";
import { Hero } from "@/components/home/hero";
import { ArtistIntroduction } from "@/components/home/artist-introduction";
import { SignatureServices } from "@/components/home/signature-services";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <ArtistIntroduction />
        <SignatureServices />
      </main>
    </>
  );
}
