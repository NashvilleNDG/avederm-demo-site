"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { CHANNELS, SITE } from "@/lib/site";

export default function Services() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const ch = CHANNELS[active];

  // any link with data-tab="<channel id>" (care links, concern cards) opens that tab
  useEffect(() => {
    const on = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>("[data-tab]");
      if (!a) return;
      const i = CHANNELS.findIndex((c) => c.id === a.dataset.tab);
      if (i >= 0) setActive(i);
    };
    document.addEventListener("click", on);
    return () => document.removeEventListener("click", on);
  }, []);

  const onKey = (e: KeyboardEvent) => {
    const n = CHANNELS.length;
    const map: Record<string, number> = {
      ArrowDown: (active + 1) % n,
      ArrowRight: (active + 1) % n,
      ArrowUp: (active - 1 + n) % n,
      ArrowLeft: (active - 1 + n) % n,
      Home: 0,
      End: n - 1,
    };
    if (!(e.key in map)) return;
    e.preventDefault();
    setActive(map[e.key]);
    tabs.current[map[e.key]]?.focus();
  };

  return (
    <div className="svc">
      <div className="svc-side">
        <p className="svc-counter" aria-hidden="true">
          <span key={active} className="svc-counter-n">
            {String(active + 1).padStart(2, "0")}
          </span>
          <span className="svc-counter-of">/ {String(CHANNELS.length).padStart(2, "0")}</span>
        </p>
        <div className="svc-tabs" role="tablist" aria-label="Areas of care" aria-orientation="vertical" onKeyDown={onKey}>
          {CHANNELS.map((c, i) => (
            <button
              key={c.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`${uid}-t-${c.id}`}
              aria-selected={i === active}
              aria-controls={`${uid}-p`}
              tabIndex={i === active ? 0 : -1}
              className="svc-tab"
              onClick={() => setActive(i)}
            >
              <span>{c.name}</span>
              <span className="svc-tab-arrow" aria-hidden="true">
                →
              </span>
            </button>
          ))}
        </div>
        <p className="svc-note">
          <strong>Direct-pay, no insurance billing.</strong> The price you see is the price you pay. You may submit receipts
          to your insurer for possible out-of-network reimbursement; it depends on your plan and is not guaranteed.
        </p>
      </div>

      <div className="svc-panel" role="tabpanel" id={`${uid}-p`} aria-labelledby={`${uid}-t-${ch.id}`}>
        <div className="svc-media" key={ch.id}>
          <Image src={ch.image} alt={ch.imageAlt} fill sizes="(max-width: 900px) 100vw, 40vw" quality={70} />
        </div>
        <div className="svc-body" key={`${ch.id}-b`}>
          <h3 className="svc-title">{ch.name}</h3>
          <p className="svc-blurb">{ch.blurb}</p>
          <ul className="svc-list">
            {ch.services.map((s, i) => (
              <li key={s.name + i} style={{ ["--i" as string]: i }}>
                <span className="svc-name">
                  {s.name}
                  {s.note && <small>{s.note}</small>}
                </span>
                <span className={`svc-price${s.price === null ? " is-var" : ""}`}>{s.label}</span>
              </li>
            ))}
          </ul>
          <a className="btn btn--dark" href={SITE.booking} target="_blank" rel="noopener">
            <span>Book {ch.name.toLowerCase().startsWith("cosmetic") ? "a cosmetic consultation" : "a visit"}</span>
            <span className="btn-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
