import Link from "next/link";
import { EditorialImage } from "@/components/home/editorial-image";
import { Arrow } from "@/components/ui/arrow";
import { contactImage, contactPage } from "@/content/contact";
import { InquiryForm } from "./inquiry-form";
import styles from "./contact.module.css";

export function ContactPage() {
  return (
    <div className={styles.page}>
      <nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Contact</span></nav>
      <section className={styles.hero} aria-labelledby="contact-title">
        <div className={styles.heroCopy}>
          <p className="eyebrow"><span aria-hidden="true"/>Let&apos;s connect</p>
          <h1 id="contact-title">Something<br/><em>beautiful awaits.</em></h1>
        </div>
        <div className={styles.heroIntro}><p>Every beautiful makeup experience begins with a conversation. Tell me a little about your occasion, your vision and the details that matter to you.</p><Link href="/contact#booking-inquiry" className={styles.textLink}>Start your inquiry <Arrow /></Link></div>
      </section>
      <div className={styles.bookingLayout}>
        <InquiryForm />
        <aside className={styles.guide} aria-labelledby="guide-title">
          <figure><EditorialImage image={contactImage} className={styles.guideImage} priority sizes="(max-width: 767px) 92vw, (max-width: 1440px) 35vw, 500px"/><figcaption><span>IN THE STUDIO</span><span>Beauty in the details</span></figcaption></figure>
          <div className={styles.guideCopy}>
            <p className="eyebrow"><span aria-hidden="true"/>A note before we begin</p>
            <h2 id="guide-title">Make it <em>personal.</em></h2>
            <p>Choose the style that feels right for you, or select “Other / not sure” if you&apos;re still exploring. A few details help shape the conversation.</p>
            <ul><li>Occasion and preferred makeup style</li><li>Event date and location, if known</li><li>Approximate number of people</li></ul>
            <Link className={styles.textLink} href="/services">Explore makeup services <Arrow /></Link>
            <Link className={styles.textLink} href="/bridal">Discover bridal experience <Arrow /></Link>
          </div>
        </aside>
      </div>
      <section className={styles.process} aria-labelledby="process-heading">
        <p className="eyebrow centered-eyebrow"><span aria-hidden="true"/>The next steps<span aria-hidden="true"/></p>
        <h2 id="process-heading">From hello to <em>your moment.</em></h2>
        <p className={styles.processIntro}>How a future live inquiry would become a personal makeup experience.</p>
        <ol>{contactPage.steps.map(step => <li key={step.number}><span aria-hidden="true">{step.number}</span><h3>{step.title}</h3><p>{step.description}</p></li>)}</ol>
      </section>
      <section className={styles.faq} aria-labelledby="contact-faq-heading">
        <div><p className="eyebrow"><span aria-hidden="true"/>A little clarity</p><h2 id="contact-faq-heading">Good to <em>know.</em></h2><p>Not sure where to begin? Here are a few helpful answers.</p></div>
        <div className={styles.faqList}>{contactPage.faqs.map(faq => <details key={faq.question}><summary>{faq.question}<span aria-hidden="true" className={styles.plus}/></summary><p>{faq.answer}</p></details>)}</div>
      </section>
      <section className={styles.endNote} aria-labelledby="end-title"><p className="eyebrow centered-eyebrow"><span aria-hidden="true"/>Your beauty, your story<span aria-hidden="true"/></p><h2 id="end-title">Still looking for <em>inspiration?</em></h2><Link href="/portfolio" className={styles.textLink}>Discover the beauty collection <Arrow /></Link></section>
    </div>
  );
}
