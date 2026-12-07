import { Arrow } from "@/components/ui/arrow";
import { homepageImageSlots } from "@/content/home";
import { EditorialImage } from "./editorial-image";

export function ArtistIntroduction() {
  return (
    <section id="about" tabIndex={-1} className="artist-section" aria-labelledby="artist-heading">
      <div className="artist-visual">
        <div className="artist-frame" aria-hidden="true" />
        <EditorialImage image={homepageImageSlots[1]} sizes="(max-width: 767px) 86vw, (max-width: 1216px) 38vw, 456px" className="artist-image" />
        <div className="artist-note"><span /> A considered approach to beauty.</div>
      </div>
      <div className="artist-copy">
        <div className="eyebrow"><span /> A little about me</div>
        <h2 id="artist-heading">Hi, I&apos;m Sophia.<br /><em>Beauty is personal.</em></h2>
        <p>I believe the most beautiful makeup is the kind that makes you feel like yourself. My approach brings together thoughtful detail, soft textures and a love of natural beauty.</p>
        <p>From a quiet bridal morning to an unforgettable editorial moment, the idea is always the same: to create a look that feels right for you.</p>
        <div className="signature" aria-label="Sophia Rose">Sophia Rose</div>
        <a className="text-link" href="#experience">Explore my approach <Arrow /></a>
      </div>
    </section>
  );
}
