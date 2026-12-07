import Link from "next/link";
import { EditorialImage } from "@/components/home/editorial-image";
import { Arrow } from "@/components/ui/arrow";
import type { EditorialPageContent } from "@/content/pages";

export function EditorialPage({ content }: { content: EditorialPageContent }) {
  const { label, title, accent, description, image, note, primary, related } = content;
  return (
    <div className="editorial-page">
      <section className="inner-hero" aria-labelledby="page-heading">
        <div className="inner-hero-copy">
          <nav aria-label="Breadcrumb" className="page-breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{label}</span>
          </nav>
          <p className="eyebrow"><span aria-hidden="true" />{label}</p>
          <h1 id="page-heading">{title}<br /><em>{accent}</em></h1>
          <p className="inner-description">{description}</p>
          <Link className="primary-link" href={primary.href}>{primary.label}<Arrow diagonal /></Link>
          <p className="inner-preview-note">Page preview · Full editorial content coming in the next design phases.</p>
        </div>
        <figure className="inner-hero-figure">
          <EditorialImage image={image} sizes="(max-width: 767px) 90vw, (max-width: 1200px) 48vw, 650px" priority className="inner-hero-image" />
          <figcaption><span>{note}</span><span>Illustrative imagery</span></figcaption>
        </figure>
      </section>
      <section className="inner-related" aria-labelledby="related-heading">
        <div>
          <p className="eyebrow"><span aria-hidden="true" />Discover more</p>
          <h2 id="related-heading">The world of <em>Sophia Rose.</em></h2>
        </div>
        <div className="inner-related-links">
          {related.map((item) => (
            <Link key={item.href} href={item.href} className="inner-related-link">
              <span><strong>{item.label}</strong><small>{item.description}</small></span><Arrow diagonal />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
