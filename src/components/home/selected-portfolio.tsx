"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { portfolioItems, type PortfolioItem } from "@/content/home";

const filters = ["All looks", "Bridal", "Soft Glam", "Editorial"] as const;
type Filter = (typeof filters)[number];

export function SelectedPortfolio() {
  const [filter, setFilter] = useState<Filter>("All looks");
  const [selected, setSelected] = useState<PortfolioItem | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const items = filter === "All looks" ? portfolioItems : portfolioItems.filter((item) => item.category === filter);

  useEffect(() => {
    const modal = dialog.current;
    if (selected && modal && !modal.open) {
      modal.showModal();
      closeButton.current?.focus();
    }
  }, [selected]);

  function closeGallery() {
    dialog.current?.close();
  }

  function clearSelection() {
    setSelected(null);
    trigger.current?.focus();
  }

  function move(direction: number) {
    if (!selected) return;
    const index = items.findIndex((item) => item.id === selected.id);
    const next = (index + direction + items.length) % items.length;
    setSelected(items[next]);
  }

  return (
    <section id="portfolio" tabIndex={-1} className="portfolio-section" aria-labelledby="portfolio-heading">
      <div className="portfolio-heading">
        <div className="eyebrow centered-eyebrow"><span /> The beauty edit <span /></div>
        <h2 id="portfolio-heading">A collection of <em>beautiful moments.</em></h2>
        <p>From quietly romantic bridal looks to expressive editorial beauty, discover the details that shape each look.</p>
      </div>
      <div className="portfolio-filters" role="group" aria-label="Filter portfolio">
        {filters.map((category) => (
          <button type="button" key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>
        ))}
      </div>
      <div className="sr-only" aria-live="polite">{items.length} looks displayed.</div>
      <div className="portfolio-grid">
        {items.map((item, index) => (
          <figure key={item.id} className="portfolio-item">
            <button
              type="button"
              className="portfolio-photo"
              onClick={(event) => { trigger.current = event.currentTarget; setSelected(item); }}
              aria-label={`View ${item.title} — ${item.category}`}
            >
              <Image src={item.path} alt={item.alt} fill sizes="(max-width: 767px) 44vw, (max-width: 1440px) 29vw, 415px" />
              <span className="portfolio-expand" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M3 6V3h3M10 3h3v3M13 10v3h-3M6 13H3v-3" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
            </button>
            <figcaption><span>{item.title}</span><small>0{index + 1} / {item.category}</small></figcaption>
          </figure>
        ))}
      </div>
      <p className="portfolio-disclosure">Illustrative beauty portfolio · AI-generated demo imagery</p>
      <dialog
        ref={dialog}
        className="portfolio-dialog"
        aria-label="Portfolio photo viewer"
        onClose={clearSelection}
        onClick={(event) => { if (event.target === event.currentTarget) closeGallery(); }}
        onKeyDown={(event) => { if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); } if (event.key === "ArrowRight") { event.preventDefault(); move(1); } }}
      >
        {selected && <div className="dialog-content">
          <div className="dialog-heading"><span>{selected.category}</span><button type="button" ref={closeButton} aria-label="Close photo viewer" onClick={closeGallery}>Close <span aria-hidden="true">×</span></button></div>
          <div className="dialog-image"><Image src={selected.path} alt={selected.alt} fill sizes="(max-width: 640px) 90vw, 540px" /></div>
          <div className="dialog-controls">
            <button aria-label="Previous photo" type="button" onClick={() => move(-1)}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m12 4-6 6 6 6" /></svg></button>
            <div aria-live="polite"><strong>{selected.title}</strong><span>{items.findIndex((item) => item.id === selected.id) + 1} / {items.length}</span></div>
            <button aria-label="Next photo" type="button" onClick={() => move(1)}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m8 4 6 6-6 6" /></svg></button>
          </div>
        </div>}
      </dialog>
    </section>
  );
}
