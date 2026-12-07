"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/ui/arrow";
import { site } from "@/content/site";

const visibleLinks = site.navigation;

export function Header() {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const [menu, setMenu] = useState({ open: false, path: pathname });
  const open = menu.open && menu.path === pathname;
  const setOpen = (value: boolean) => setMenu({ open: value, path: pathname });
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu({ open: false, path: pathname });
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, pathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMenu((previous) => ({ ...previous, open: false }));
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function navigateFromMenu(href: string) {
    setOpen(false);
    if (href === pathname) menuButton.current?.focus();
  }

  return (
    <header id="top" className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="site-header-inner">
        <Link className="header-brand" href="/" onClick={() => setOpen(false)}>
          <span>{site.artistName}</span>{" "}
          <small>{site.descriptor}</small>
        </Link>
        <nav className="desktop-navigation" aria-label="Main navigation">
          {visibleLinks.map(({ label, href }) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}
        </nav>
        <Link className="header-cta" href="/contact">Book your experience <Arrow diagonal /></Link>
        <button
          ref={menuButton}
          className="mobile-menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <span className={open ? "menu-icon is-open" : "menu-icon"} aria-hidden="true"><i /><i /></span>
          <span>{open ? "Close" : "Menu"}</span>
        </button>
      </div>
      <nav id="mobile-navigation" className="mobile-navigation" aria-label="Mobile navigation" hidden={!open}>
        {visibleLinks.map(({ label, href }, index) => (
          <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => navigateFromMenu(href)}>
            <span>{label}</span><small aria-hidden="true">0{index + 1}</small>
          </Link>
        ))}
        <Link className="mobile-services-link" href="/contact" onClick={() => navigateFromMenu("/contact")}>Book your experience <Arrow diagonal /></Link>
      </nav>
    </header>
  );
}
