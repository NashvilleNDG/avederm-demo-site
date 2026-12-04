"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";
import { EmailLink, PhoneLink, SocialLinks } from "@/components/Icons";

const NAV = [
  ["Home", "/"],
  ["Care", "#care"],
  ["Pricing", "#services"],
  ["Your visit", "#journey"],
  ["Team", "#team"],
  ["Journal", "/blog"],
  ["Visit us", "#visit"],
] as const;

/** The clinic's wordmark. `tone` picks the light version (on dark) or the ink version (on light). */
export function Logo({ tone = "ivory", className = "" }: { tone?: "ivory" | "ink"; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={`logo ${className}`}
      src={`/images/logo-${tone}.png`}
      width={900}
      height={280}
      alt="Avenue Dermatology"
      decoding="async"
    />
  );
}

export default function Header() {
  const pathname = usePathname();
  const home = pathname === "/";
  // section anchors live on the home page; elsewhere they link back to it
  const to = (href: string) => {
    if (href === "/") return home ? "#top" : "/";
    return href.startsWith("#") && !home ? `/${href}` : href;
  };
  const current = (href: string) =>
    (href === "/" && home) || (href === "/blog" && pathname.startsWith("/blog")) ? "page" : undefined;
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
        <a className="nav-brand" href={home ? "#top" : "/"} onClick={() => setOpen(false)}>
          <Logo />
        </a>
        <nav aria-label="Primary" className="nav-links">
          <ul>
            {NAV.map(([label, href]) => (
              <li key={href}>
                <a
                  className="ulink ulink--light"
                  href={to(href)}
                  aria-current={current(href)}
                >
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
              <a href={to(href)} aria-current={current(href)} onClick={() => setOpen(false)}>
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
          <div className="contact-links">
            <PhoneLink />
            <EmailLink />
            <SocialLinks uid="menu" />
          </div>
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
