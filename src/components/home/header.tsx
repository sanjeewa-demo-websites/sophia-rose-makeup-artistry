"use client";

import { useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/ui/arrow";
import { site } from "@/content/site";

const visibleLinks = site.navigation;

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

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function navigateFromMenu(href: string) {
    setOpen(false);
    document.querySelector<HTMLElement>(href)?.focus({ preventScroll: true });
  }

  return (
    <header id="top" className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="site-header-inner">
        <a className="header-brand" href="#top" onClick={() => setOpen(false)}>
          <span>{site.artistName}</span>{" "}
          <small>{site.descriptor}</small>
        </a>
        <nav className="desktop-navigation" aria-label="Main navigation">
          {visibleLinks.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="header-cta" href="#contact">Book your experience <Arrow diagonal /></a>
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
          <a key={href} href={href} onClick={() => navigateFromMenu(href)}>
            <span>{label}</span><small aria-hidden="true">0{index + 1}</small>
          </a>
        ))}
        <a className="mobile-services-link" href="#contact" onClick={() => navigateFromMenu("#contact")}>Book your experience <Arrow diagonal /></a>
      </nav>
    </header>
  );
}
