"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

const NAV = [
  ["Protocol", "#protocol"],
  ["Ledger", "#ledger"],
  ["Observers", "#observers"],
  ["Overhead", "#overhead"],
  ["Visit", "#visit"],
] as const;

export function Mark() {
  return (
    <svg className="mark" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="13" />
      <circle cx="16" cy="16" r="5.5" />
      <path d="M16 1v6M16 25v6M1 16h6M25 16h6" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <header className={`hdr${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <a className="hdr-brand" href="#top" onClick={() => setOpen(false)}>
        <Mark />
        <span className="brand-long">
          Avenue <b>Dermatology</b>
        </span>
        <span className="brand-short">
          Ave <b>Derm</b>
        </span>
        <span className="sr-only">, back to top</span>
      </a>
      <nav className="hdr-nav" aria-label="Primary">
        <ul id="site-menu">
          {NAV.map(([label, href], i) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)}>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <p className="menu-meta mono">
          <span>Mon–Fri 8am–4pm · Sat–Sun by appointment</span>
          <span>1800 West End Ave, Suite 300</span>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
      </nav>
      <div className="hdr-actions">
        <button
          className="hdr-menu mono"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Index"}
        </button>
        <a className="btn btn--fluoro btn--sm" href={SITE.booking} target="_blank" rel="noopener">
          <span>
            Book<span className="hide-sm"> a visit</span>
          </span>{" "}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
