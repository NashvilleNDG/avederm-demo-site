"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";

const NAV = [
  ["Care", "#care"],
  ["Pricing", "#services"],
  ["Your visit", "#journey"],
  ["Team", "#team"],
  ["Visit us", "#visit"],
] as const;

export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg className={`monogram ${className}`} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="19" />
      <text x="20" y="27" textAnchor="middle">
        A
      </text>
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const on = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      // hide while reading downward, return as soon as the visitor scrolls up
      setHidden(y > 480 && y > last.current + 4);
      if (y < last.current - 4 || y < 480) setHidden(false);
      last.current = y;
    };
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
    <header className={`nav${hidden && !open ? " is-hidden" : ""}${solid ? " is-solid" : ""}${open ? " is-open" : ""}`}>
      <div className="nav-pill">
        <a className="nav-brand" href="#top" onClick={() => setOpen(false)}>
          <Monogram />
          <span>
            Avenue <em>Dermatology</em>
          </span>
        </a>
        <nav aria-label="Primary" className="nav-links">
          <ul>
            {NAV.map(([label, href]) => (
              <li key={href}>
                <a className="ulink ulink--light" href={href}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-actions">
          <a className="btn btn--gold btn--sm" href={SITE.booking} target="_blank" rel="noopener" data-magnetic>
            <span>Book a visit</span>
            <span className="btn-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
          <button
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <i />
            <i />
          </button>
        </div>
      </div>

      <div className="sheet" id="mobile-menu" hidden={!open}>
        <ul>
          {NAV.map(([label, href], i) => (
            <li key={href} style={{ ["--i" as string]: i }}>
              <a href={href} onClick={() => setOpen(false)}>
                <span className="sheet-n">0{i + 1}</span>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="sheet-meta">
          <p>
            {SITE.street}
            <br />
            Nashville, TN 37203
          </p>
          <p>
            Mon–Fri 8am–4pm
            <br />
            Sat–Sun by appointment
          </p>
          <a className="ulink" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
        </div>
        <a className="btn btn--gold sheet-book" href={SITE.booking} target="_blank" rel="noopener">
          <span>Book a visit</span>
          <span className="btn-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      </div>
    </header>
  );
}
