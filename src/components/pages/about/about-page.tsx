import Link from "next/link";
import { EditorialImage } from "@/components/home/editorial-image";
import { Arrow } from "@/components/ui/arrow";
import { about, aboutImages } from "@/content/about";
import styles from "./about.module.css";

export function AboutPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="about-heading">
        <div className={styles.heroCopy}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">About</span>
          </nav>
          <div className={styles.heroBody}>
            <p className="eyebrow"><span aria-hidden="true" />{about.hero.eyebrow}</p>
            <h1 id="about-heading">{about.hero.title}<br /><em>{about.hero.accent}</em></h1>
            <p className={styles.intro}>{about.hero.intro}</p>
            <Link className={styles.underlinedLink} href="/about#my-story">Get to know me <Arrow /></Link>
          </div>
          <div className={styles.heroFoot}><span>Sophia Rose</span><span>Makeup artistry · A personal approach</span></div>
        </div>
        <figure className={styles.heroFigure}>
          <EditorialImage image={aboutImages.portrait} sizes="(max-width: 767px) 91vw, (max-width: 1440px) 40vw, 570px" priority className={styles.heroImage}/>
          <figcaption><span>01 / Meet the artist</span><span>Illustrative portrait</span></figcaption>
        </figure>
      </section>

      <section id="my-story" className={styles.story} aria-labelledby="story-heading">
        <div className={styles.storyTitle}>
          <p className="eyebrow"><span aria-hidden="true" />My philosophy</p>
          <h2 id="story-heading">{about.story.title}<br /><em>{about.story.accent}</em></h2>
          <span className={styles.storyIndex} aria-hidden="true">01 — 03</span>
        </div>
        <div className={styles.storyText}>
          {about.story.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p className={styles.signature}>With love,<br /><em>Sophia Rose</em></p>
        </div>
      </section>

      <section className={styles.manifesto} aria-label="Sophia Rose beauty philosophy">
        <figure className={styles.detailFigure}>
          <EditorialImage image={aboutImages.detail} sizes="(max-width: 767px) 91vw, (max-width: 1440px) 35vw, 480px" className={styles.detailImage}/>
        </figure>
        <div className={styles.quoteCopy}>
          <p className={styles.quoteLabel}>The Sophia Rose philosophy</p>
          <blockquote><span aria-hidden="true">“</span><p>{about.quote}</p></blockquote>
          <p className={styles.quoteByline}>— Sophia Rose · Brand philosophy</p>
        </div>
      </section>

      <section className={styles.values} aria-labelledby="values-heading">
        <div className={styles.valuesHeading}>
          <p className="eyebrow"><span aria-hidden="true" />What matters</p>
          <h2 id="values-heading">Beauty with <em>intention.</em></h2>
          <p>Three ideas at the heart of the artistry.</p>
        </div>
        <ol className={styles.valuesGrid}>
          {about.values.map((value) => (
            <li key={value.number} className={styles.value}>
              <span className={styles.valueNumber} aria-hidden="true">{value.number}</span>
              <h3>{value.title}</h3><p>{value.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.studio} aria-labelledby="studio-heading">
        <figure className={styles.studioFigure}>
          <EditorialImage image={aboutImages.studio} sizes="(max-width: 767px) 91vw, (max-width: 1440px) 52vw, 740px" className={styles.studioImage}/>
          <figcaption>02 / The artistry in motion <span>Illustrative studio scene</span></figcaption>
        </figure>
        <div className={styles.studioCopy}>
          <p className="eyebrow"><span aria-hidden="true" />In the studio</p>
          <h2 id="studio-heading">{about.studio.title}<br /><em>{about.studio.accent}</em></h2>
          <p>{about.studio.description}</p>
          <Link className={styles.underlinedLink} href="/services">Explore my services <Arrow diagonal /></Link>
        </div>
      </section>

      <section className={styles.cta} aria-labelledby="about-cta-heading">
        <p className="eyebrow"><span aria-hidden="true" />Your moment awaits</p>
        <h2 id="about-cta-heading">Let&apos;s create something <em>beautiful.</em></h2>
        <p>Tell me a little about your occasion, and discover a look that feels like you.</p>
        <div className={styles.actions}>
          <Link className="primary-link" href="/contact">Get in touch <Arrow diagonal /></Link>
          <Link className={styles.underlinedLink} href="/portfolio">Explore the portfolio <Arrow /></Link>
        </div>
      </section>
    </div>
  );
}
