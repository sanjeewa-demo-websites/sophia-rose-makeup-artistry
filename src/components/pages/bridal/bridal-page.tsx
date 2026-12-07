import Link from "next/link";
import { EditorialImage } from "@/components/home/editorial-image";
import { Arrow } from "@/components/ui/arrow";
import { bridalHero, bridalPreparation, bridalLooks, bridalPage } from "@/content/bridal";
import styles from "./bridal.module.css";

export function BridalPage() {
  return (
    <div className={styles.page}>
      <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
        <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Bridal</span>
      </nav>
      <section className={styles.hero} aria-labelledby="bridal-title">
        <div className={styles.heroCopy}>
          <p className="eyebrow"><span aria-hidden="true"/>The bridal experience</p>
          <h1 id="bridal-title">For the day<br/><em>that is yours.</em></h1>
          <p>A quiet moment of beauty before everything begins. Thoughtfully tailored bridal makeup, for a celebration that feels entirely like you.</p>
          <div className={styles.heroActions}>
            <Link href="/contact" className="primary-link">Inquire about your wedding <Arrow diagonal /></Link>
            <Link href="/bridal#bridal-journey" className={styles.textLink}>Discover the journey <Arrow /></Link>
          </div>
        </div>
        <figure className={styles.heroFigure}>
          <EditorialImage image={bridalHero} className={styles.heroImage} sizes="(max-width: 767px) 92vw, (max-width: 1440px) 54vw, 780px" priority />
          <figcaption><span>THE WEDDING EDIT</span><span>A morning to remember</span></figcaption>
        </figure>
      </section>
      <section className={styles.intro} aria-labelledby="bridal-intro-heading">
        <p className="eyebrow centered-eyebrow"><span aria-hidden="true"/>Beauty with feeling<span aria-hidden="true"/></p>
        <h2 id="bridal-intro-heading">The most beautiful thing<br/> is <em>feeling like yourself.</em></h2>
        <p>From the first look to the last little detail, the intention is simple: to create makeup that complements your individuality and the atmosphere of your wedding.</p>
        <div className={styles.ornament} aria-hidden="true"><span/><svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth=".8"><path d="M13 1c0 7 5 12 12 12-7 0-12 5-12 12 0-7-5-12-12-12C8 13 13 8 13 1Z"/></svg><span/></div>
      </section>
      <section className={styles.artistry} aria-labelledby="artistry-heading">
        <figure className={styles.preparationFigure}>
          <EditorialImage image={bridalPreparation} className={styles.preparationImage} sizes="(max-width: 767px) 91vw, (max-width: 1440px) 43vw, 620px"/>
          <figcaption><span>The finishing touches</span><span>Illustrative bridal artistry</span></figcaption>
        </figure>
        <div className={styles.artistryCopy}>
          <p className="eyebrow"><span aria-hidden="true"/>Considered bridal artistry</p>
          <h2 id="artistry-heading">Every little <em>detail.</em></h2>
          <p>Not simply a makeup look, but a thoughtful experience shaped around the person wearing it.</p>
          <ol className={styles.elements}>
            {bridalPage.elements.map(item => <li key={item.number}><span aria-hidden="true">{item.number}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></li>)}
          </ol>
          <Link href="/services#bridal" className={styles.textLink}>Explore bridal services <Arrow /></Link>
        </div>
      </section>
      <section id="bridal-journey" className={styles.journey} aria-labelledby="journey-heading">
        <div className={styles.journeyHeading}>
          <div><p className="eyebrow"><span aria-hidden="true"/>From hello to I do</p><h2 id="journey-heading">A beautiful <em>journey.</em></h2></div>
          <p>Four thoughtful moments to help you plan a personal, relaxed wedding makeup experience.</p>
        </div>
        <ol className={styles.journeySteps}>
          {bridalPage.journey.map(step => <li key={step.number}><div className={styles.stepIndex}><span aria-hidden="true">{step.number}</span><span aria-hidden="true" className={styles.stepDot}/></div><p className={styles.stepLabel}>{step.label}</p><h3>{step.title}</h3><p>{step.description}</p></li>)}
        </ol>
      </section>
      <section className={styles.inspiration} aria-labelledby="inspiration-heading">
        <div className={styles.inspirationHeading}>
          <div><p className="eyebrow"><span aria-hidden="true"/>The bridal beauty edit</p><h2 id="inspiration-heading">A little <em>inspiration.</em></h2></div>
          <Link href="/portfolio#gallery" className={styles.textLink}>View the collection <Arrow /></Link>
        </div>
        <div className={styles.looks}>
          {bridalLooks.map((look,index) => <figure key={look.id}><EditorialImage image={look} className={styles.lookImage} sizes="(max-width: 520px) 43vw, (max-width: 767px) 44vw, (max-width: 1440px) 29vw, 420px"/><figcaption><span>{look.title}</span><small>0{index+1} / Bridal</small></figcaption></figure>)}
        </div>
        <p className={styles.disclosure}>Illustrative bridal inspiration &middot; AI-generated demo imagery</p>
      </section>
      <section className={styles.faq} aria-labelledby="bridal-faq-heading">
        <div className={styles.faqIntro}>
          <p className="eyebrow"><span aria-hidden="true"/>Before we begin</p>
          <h2 id="bridal-faq-heading">Your bridal <em>questions.</em></h2>
          <p>A few helpful details for the lovely days of wedding planning ahead.</p>
          <Link href="/contact" className={styles.textLink}>Ask a question <Arrow diagonal /></Link>
        </div>
        <div className={styles.faqList}>
          {bridalPage.faqs.map(item => <details key={item.question} className={styles.faqItem}><summary>{item.question}<span className={styles.plus} aria-hidden="true"/></summary><p>{item.answer}</p></details>)}
        </div>
      </section>
      <section className={styles.cta} aria-labelledby="bridal-cta">
        <p className="eyebrow centered-eyebrow"><span aria-hidden="true"/>Your wedding, your story<span aria-hidden="true"/></p>
        <h2 id="bridal-cta">Let&apos;s make it <em>beautiful.</em></h2>
        <p>Tell me a little about your day, the feeling you want to capture and the details that make it yours.</p>
        <Link href="/contact" className="primary-link">Start your bridal inquiry <Arrow diagonal /></Link>
        <small>Demo inquiry &middot; No booking or payment is taken online.</small>
      </section>
    </div>
  );
}
