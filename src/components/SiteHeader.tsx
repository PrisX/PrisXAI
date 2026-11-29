"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import site from "@/app/site.module.css";
import { Wordmark } from "./Wordmark";

/** Past this many pixels of scroll, the wordmark folds down to the grid X. */
const COMPACT_AT = 48;

/** The API platform (closed beta), served by the separate prisx-platform Worker. */
const PLATFORM = "https://platform.prisx.tech";

const LINKS = [
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Work" },
  { href: "/#research", label: "Research" },
  { href: "/news", label: "News" },
  { href: "/#people", label: "People" },
];

export function SiteHeader() {
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sync = () => setCompact(window.scrollY > COMPACT_AT);
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, []);

  // While the phone menu is open: lock page scroll, close on Escape or on widening past the breakpoint.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    panel.current?.querySelector("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 861px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <>
      <a className={site.skip} href="#main">
        Skip to content
      </a>
      <header className={site.nav} data-open={open || undefined}>
        <div className={site.navInner}>
          <Link href="/#top" aria-label="PrisX AI, home" className={site.home} onClick={() => setOpen(false)}>
            <Wordmark compact={compact && !open} />
          </Link>
          <nav aria-label="Sections" className={site.navLinks}>
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
          <a href={PLATFORM} className={`${site.pill} ${site.pillDark} ${site.navCta}`}>
            Platform
          </a>
          <button
            ref={button}
            type="button"
            className={site.menuButton}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </header>
      <div id="site-menu" ref={panel} className={site.menu} data-open={open || undefined} hidden={!open}>
        <nav aria-label="Menu">
          <ul>
            {LINKS.map((l, i) => (
              <li key={l.href} style={{ ["--i" as string]: i }}>
                <Link href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={PLATFORM} className={`${site.pill} ${site.pillLight} ${site.pillLg}`} onClick={() => setOpen(false)}>
            Platform
          </a>
        </nav>
      </div>
    </>
  );
}
