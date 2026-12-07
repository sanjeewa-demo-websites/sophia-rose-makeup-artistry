import Link from "next/link";
import { EditorialImage } from "@/components/home/editorial-image";
import { Arrow } from "@/components/ui/arrow";
import { serviceFeatures, serviceHero, servicePage } from "@/content/services";
import styles from "./services.module.css";

export function ServicesPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="services-title">
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Services</span>
        </nav>
        <div className={styles.heroHeading}>
          <div>
            <p className="eyebrow"><span aria-hidden="true" />The beauty menu</p>
            <h1 id="services-title">Beauty, tailored<br /><em>to you.</em></h1>
          </div>
          <div className={styles.heroIntro}>
            <p>Every occasion has a feeling of its own. Discover considered makeup artistry that honours yours.</p>
            <Link className={styles.textLink} href="/services#signature-services">Explore the services <Arrow /></Link>
          </div>
        </div>
        <figure className={styles.heroFigure}>
          <EditorialImage image={serviceHero} className={styles.heroImage} sizes="(max-width: 767px) 92vw, (max-width: 1440px) 91vw, 1315px" priority/>
          <figcaption><span>Beauty in every detail</span><span>Illustrative editorial photography</span></figcaption>
        </figure>
      </section>

      <section className={styles.catalog} id="signature-services" aria-labelledby="catalog-heading">
        <div className={styles.catalogHeader}>
          <div>
            <p className="eyebrow"><span aria-hidden="true" />Signature services</p>
            <h2 id="catalog-heading">Find your <em>moment.</em></h2>
          </div>
          <p>Three signature styles, one thoughtful approach.</p>
        </div>
        <nav className={styles.serviceIndex} aria-label="Explore service categories">
          {serviceFeatures.map((service) => (
            <Link key={service.id} href={`/services#${service.id}`}><span>{service.number}</span>{service.title}<Arrow /></Link>
          ))}
        </nav>
        <div className={styles.serviceList}>
          {serviceFeatures.map((service, index) => (
            <article key={service.id} id={service.id} aria-labelledby={`${service.id}-heading`} className={`${styles.service} ${index === 1 ? styles.reverse : ""}`}>
              <figure className={styles.serviceFigure}>
                <EditorialImage image={service.image} sizes="(max-width: 767px) 91vw, (max-width: 1440px) 43vw, 620px" className={styles.serviceImage}/>
                <figcaption><span>{service.number} / The signature edit</span><span>Illustrative look</span></figcaption>
              </figure>
              <div className={styles.serviceCopy}>
                <p className="eyebrow"><span aria-hidden="true" />Service {service.number}</p>
                <h3 id={`${service.id}-heading`}>{service.title}</h3>
                <p className={styles.descriptor}>{service.descriptor}</p>
                <p className={styles.description}>{service.description}</p>
                <p className={styles.occasions}>{service.occasions}</p>
                <div className={styles.highlights}>
                  <h4>The experience</h4>
                  <ul>{service.highlights.map((item) => <li key={item}><span aria-hidden="true"/> {item}</li>)}</ul>
                </div>
                <div className={styles.serviceActions}>
                  <Link href="/contact" className="primary-link">{service.inquiryLabel} <Arrow diagonal /></Link>
                  {service.secondaryLink && <Link href={service.secondaryLink.href} className={styles.textLink}>{service.secondaryLink.label} <Arrow /></Link>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.process} aria-labelledby="process-heading">
        <div className={styles.processHeader}>
          <p>From first hello to final touch</p>
          <h2 id="process-heading">The art of <em>feeling ready.</em></h2>
          <p>A little planning, a little conversation, and room for your individual style.</p>
        </div>
        <ol className={styles.processGrid}>
          {servicePage.process.map((step) => <li key={step.number}><span aria-hidden="true">{step.number}</span><h3>{step.title}</h3><p>{step.description}</p></li>)}
        </ol>
      </section>

      <section className={styles.faq} aria-labelledby="faq-heading">
        <div className={styles.faqIntro}>
          <p className="eyebrow"><span aria-hidden="true"/>A little more clarity</p>
          <h2 id="faq-heading">Good to <em>know.</em></h2>
          <p>Some helpful answers before we begin.</p>
          <Link href="/contact" className={styles.textLink}>Ask a question <Arrow diagonal /></Link>
        </div>
        <div className={styles.faqList}>
          {servicePage.faqs.map((faq) => (
            <details key={faq.question} className={styles.faqItem}>
              <summary>{faq.question}<span aria-hidden="true" className={styles.plus}/></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.cta} aria-labelledby="services-cta">
        <div>
          <p className="eyebrow"><span aria-hidden="true"/>Your beauty, your story</p>
          <h2 id="services-cta">Let&apos;s find what <em>feels like you.</em></h2>
        </div>
        <div>
          <p>Share your occasion and the look you have in mind. Let&apos;s start with a conversation.</p>
          <div className={styles.ctaActions}>
            <Link href="/contact" className="primary-link">Start your inquiry <Arrow diagonal /></Link>
            <Link href="/portfolio" className={styles.textLink}>View the portfolio <Arrow /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
