"use client";

import { useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/ui/arrow";
import { site } from "@/content/site";

const visibleLinks = site.navigation.filter(({ href }) =>
  ["#home", "#about", "#services"].includes(href),
);

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="site-header-inner">
        <a className="header-brand" href="#home" aria-label={site.name} onClick={() => setOpen(false)}>
          <span>{site.artistName}</span>
          <small>{site.descriptor}</small>
        </a>
        <nav className="desktop-navigation" aria-label="Main navigation">
          {visibleLinks.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="header-cta" href="#services">Discover services <Arrow diagonal /></a>
        <button
          ref={menuButton}
          className="mobile-menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className={open ? "menu-icon is-open" : "menu-icon"} aria-hidden="true"><i /><i /></span>
          <span>{open ? "Close" : "Menu"}</span>
        </button>
      </div>
      <nav id="mobile-navigation" className="mobile-navigation" aria-label="Mobile navigation" hidden={!open}>
        {visibleLinks.map(({ label, href }, index) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            <span>{label}</span><small>0{index + 1}</small>
          </a>
        ))}
        <a className="mobile-services-link" href="#services" onClick={() => setOpen(false)}>Discover services <Arrow diagonal /></a>
      </nav>
    </header>
  );
}
