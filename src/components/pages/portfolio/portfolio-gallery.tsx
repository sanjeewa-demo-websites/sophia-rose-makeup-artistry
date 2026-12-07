"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { collection, portfolioFilters, type PortfolioFilter } from "@/content/portfolio";
import styles from "./portfolio.module.css";

function ExpandIcon() {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M3 8V3h5M12 3h5v5M17 12v5h-5M8 17H3v-5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

function Chevron({ previous = false }: { previous?: boolean }) {
  return <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d={previous ? "m15 5-7 7 7 7" : "m9 5 7 7-7 7"} strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export function PortfolioGallery() {
  const [filter, setFilter] = useState<PortfolioFilter>("All looks");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const items = filter === "All looks" ? collection : collection.filter(item => item.category === filter);
  const index = items.findIndex(item => item.id === selectedId);
  const selected = items[index];

  useEffect(() => {
    const modal = dialog.current;
    if (selectedId && modal && !modal.open) {
      modal.showModal();
      closeButton.current?.focus();
    }
  }, [selectedId]);

  function move(direction: number) {
    if (index < 0) return;
    setSelectedId(items[(index + direction + items.length) % items.length].id);
  }

  function close() {
    dialog.current?.close();
  }

  return (
    <section id="gallery" className={styles.gallery} aria-labelledby="gallery-heading">
      <div className={styles.galleryHeading}>
        <div>
          <p className="eyebrow"><span aria-hidden="true"/>Selected looks</p>
          <h2 id="gallery-heading">The <em>collection.</em></h2>
        </div>
        <p>Explore three distinct expressions of beauty. Select any portrait to see the finer details.</p>
      </div>
      <div className={styles.filterBar}>
        <div className={styles.filters} role="group" aria-label="Filter beauty looks">
          {portfolioFilters.map(category => (
            <button type="button" key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>
              {category}
            </button>
          ))}
        </div>
        <p role="status" className={styles.count}>{String(items.length).padStart(2, "0")} / {String(collection.length).padStart(2, "0")} looks</p>
      </div>
      <div className={styles.grid} key={filter}>
        {items.map(item => (
          <figure key={item.id} className={styles.look}>
            <button className={styles.photo} type="button" aria-label={`View ${item.title} — ${item.category}`} onClick={event => { trigger.current = event.currentTarget; setSelectedId(item.id); }}>
              <Image src={item.path} alt={item.alt} fill sizes="(max-width: 520px) 44vw, (max-width: 767px) 44vw, (max-width: 1440px) 29vw, 425px" />
              <span className={styles.expand}><ExpandIcon /></span>
            </button>
            <figcaption className={styles.caption}>
              <div><h3>{item.title}</h3><p>{item.category}</p></div>
              <span aria-hidden="true">{String(collection.indexOf(item) + 1).padStart(2, "0")}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className={styles.disclosure}>Illustrative beauty portfolio &middot; AI-generated demo photography</p>
      <dialog ref={dialog} className={styles.viewer} aria-label="Beauty photo viewer"
        onClose={() => { setSelectedId(null); trigger.current?.focus(); }}
        onClick={event => { if (event.target === event.currentTarget) close(); }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
          if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
        }}>
        {selected && <div className={styles.viewerLayout}>
          <div className={styles.viewerTop}><span>THE BEAUTY EDIT / {selected.category}</span><button ref={closeButton} type="button" aria-label="Close photo viewer" onClick={close}>Close <span aria-hidden="true">×</span></button></div>
          <div className={styles.viewerStage}>
            <button type="button" className={styles.previous} aria-label="Previous photo" onClick={() => move(-1)}><Chevron previous /></button>
            <div className={styles.viewerImage}><Image key={selected.id} src={selected.path} alt={selected.alt} fill sizes="(max-width: 767px) 90vw, 720px" loading="eager" /></div>
            <button type="button" className={styles.next} aria-label="Next photo" onClick={() => move(1)}><Chevron /></button>
          </div>
          <div className={styles.viewerCaption} aria-live="polite"><h3>{selected.title}</h3><p>{selected.category} &middot; {index + 1} of {items.length}</p></div>
        </div>}
      </dialog>
    </section>
  );
}
