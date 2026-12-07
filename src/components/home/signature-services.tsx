import { homepageImageSlots, services } from "@/content/home";
import { EditorialImage } from "./editorial-image";

const serviceDetails = [
  "A timeless, individual look for your wedding day, with a soft and considered finish.",
  "Elevated beauty for celebrations, special occasions and those moments you want to feel your best.",
  "An expressive, refined approach to beauty for creative projects and fashion-led imagery.",
];

export function SignatureServices() {
  return (
    <section id="services" tabIndex={-1} className="services-section" aria-labelledby="services-heading">
      <div className="services-inner">
        <div className="services-heading">
          <div>
            <div className="eyebrow"><span /> Signature services</div>
            <h2 id="services-heading">Beauty for <em>every occasion.</em></h2>
          </div>
          <p>Three considered ways to bring your vision to life, each shaped around your own features, style and occasion.</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <article key={service.id} className="service-card">
              <div className="service-card-visual">
                <EditorialImage image={homepageImageSlots[index + 2]} sizes="(max-width: 520px) 90vw, (max-width: 767px) 43vw, (max-width: 1440px) 29vw, 407px" className="service-image" />
                <span className="service-index" aria-hidden="true">0{index + 1}</span>
              </div>
              <div className="service-title"><h3>{service.name}</h3><span aria-hidden="true">/</span></div>
              <p>{serviceDetails[index]}</p>
            </article>
          ))}
        </div>
        <div className="services-endnote"><span /><p>Different moments. The same attention to detail.</p><span /></div>
      </div>
    </section>
  );
}
