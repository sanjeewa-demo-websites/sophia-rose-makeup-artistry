import Link from "next/link";
import { EditorialImage } from "@/components/home/editorial-image";
import { Arrow } from "@/components/ui/arrow";
import { portfolioHero } from "@/content/portfolio";
import { PortfolioGallery } from "./portfolio-gallery";
import styles from "./portfolio.module.css";

export function PortfolioPage() {
  return (
    <div className={styles.page}>
      <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
        <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Portfolio</span>
      </nav>
      <section className={styles.hero} aria-labelledby="portfolio-title">
        <div className={styles.heroCopy}>
          <p className="eyebrow"><span aria-hidden="true"/>The Sophia Rose beauty edit</p>
          <h1 id="portfolio-title">Beauty in<br/> every <em>detail.</em></h1>
          <p>Softness, expression and individuality. A collection of looks inspired by the way beauty can feel, as much as the way it can appear.</p>
          <Link className={styles.textLink} href="/portfolio#gallery">Explore the collection <Arrow /></Link>
          <div className={styles.heroIndex}><span>01 — 03</span><span>Bridal / Soft Glam / Editorial</span></div>
        </div>
        <figure className={styles.heroFigure}>
          <EditorialImage image={portfolioHero} className={styles.heroPhoto} sizes="(max-width: 767px) 92vw, (max-width: 1440px) 45vw, 650px" priority />
          <figcaption><span>THE BEAUTY EDIT</span><span>Light, colour &amp; form</span></figcaption>
        </figure>
      </section>
      <PortfolioGallery />
      <section className={styles.cta} aria-labelledby="portfolio-cta">
        <div>
          <p className="eyebrow"><span aria-hidden="true"/>Make it yours</p>
          <h2 id="portfolio-cta">Inspired by <em>a look?</em></h2>
        </div>
        <div>
          <p>Let&apos;s take the details you love and make them feel entirely your own.</p>
          <div className={styles.ctaActions}>
            <Link href="/contact" className="primary-link">Start your inquiry <Arrow diagonal /></Link>
            <Link href="/services" className={styles.textLink}>Explore services <Arrow /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
