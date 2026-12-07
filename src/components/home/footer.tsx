import { site } from "@/content/site";
import { Arrow } from "@/components/ui/arrow";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div className="footer-brand-group">
            <a className="footer-brand header-brand" href="#home" aria-label={site.name}><span>{site.artistName}</span><small>{site.descriptor}</small></a>
            <p>Timeless beauty, naturally yours.</p>
          </div>
          <nav aria-label="Footer navigation" className="footer-navigation">
            {site.navigation.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <a className="footer-link" href="#contact">Let&apos;s connect <Arrow diagonal /></a>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Sophia Rose Makeup Artistry.</p>
          <p>Demonstration portfolio · AI-generated imagery</p>
          <a href="#home">Back to top <span aria-hidden="true" className="footer-up-arrow"> <Arrow /> </span></a>
        </div>
      </div>
    </footer>
  );
}
