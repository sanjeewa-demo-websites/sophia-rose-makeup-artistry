import { Arrow } from "@/components/ui/arrow";
import { homepageImageSlots } from "@/content/home";
import { EditorialImage } from "./editorial-image";

export function Hero() {
  const image = homepageImageSlots[0];

  return (
    <section id="home" tabIndex={-1} className="hero-section" aria-labelledby="hero-heading">
      <div className="hero-panel">
        <div className="hero-copy">
          <div className="eyebrow"><span /> Independent makeup artistry</div>
          <h1 id="hero-heading">Timeless beauty,<br /><em>naturally yours.</em></h1>
          <p>Considered makeup for the moments that matter. A little softness, a little artistry, and a look that feels beautifully like you.</p>
          <a className="primary-link" href="#contact">Book your experience <Arrow diagonal /></a>
          <div className="hero-caption"><span /><span>Bridal · Soft glam · Editorial</span></div>
        </div>
        <div className="hero-visual">
          <EditorialImage image={image} sizes="(max-width: 767px) 92vw, (max-width: 1440px) 47vw, 676px" priority className="hero-image" />
          <div className="image-index" aria-hidden="true">THE BEAUTY EDIT <span>01</span></div>
        </div>
      </div>
      <div className="hero-underbar" aria-hidden="true">
        <span>MAKEUP WITH INTENTION.</span>
        <span className="hero-underbar-line" />
        <span>THE ART OF FEELING LIKE YOU.</span>
      </div>
    </section>
  );
}
