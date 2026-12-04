"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { CHANNELS, SITE, type Service } from "@/lib/site";

const MAX = 250;
const TICKS = Array.from({ length: 11 }, (_, i) => i * 25);

type Hit = { ch: string; s: Service; i: number };

// stack services that share a price so every reading is visible on the scale
function buildMarks() {
  const seen = new Map<number, number>();
  const marks: (Hit & { lane: number })[] = [];
  CHANNELS.forEach((c) =>
    c.services.forEach((s, i) => {
      if (s.price === null) return;
      const lane = seen.get(s.price) ?? 0;
      seen.set(s.price, lane + 1);
      marks.push({ ch: c.id, s, i, lane });
    }),
  );
  return marks;
}
const MARKS = buildMarks();
const VARIABLE = CHANNELS.flatMap((c) => c.services.filter((s) => s.price === null).map((s) => ({ ch: c.id, s })));

export default function Ledger() {
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const channel = CHANNELS[active];
  const focus = hover !== null ? channel.services[hover] : null;
  const priced = channel.services.filter((s) => s.price !== null).map((s) => s.price as number);
  const range = priced.length
    ? Math.min(...priced) === Math.max(...priced)
      ? `$${priced[0]}`
      : `$${Math.min(...priced)}–${Math.max(...priced)}`
    : "Varies";
  const reading = focus ? (focus.price === null ? focus.label : `$${focus.price}`) : range;

  const onKey = (e: KeyboardEvent) => {
    const n = CHANNELS.length;
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (active + 1) % n;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (active - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    setHover(null);
    tabs.current[next]?.focus();
  };

  return (
    <div className="ledger">
      <figure className="scale" aria-label="Every listed price, plotted on one scale from $0 to $250">
        <div className="scale-track">
          <div className="scale-reading" aria-live="polite">
            <span className="mono">{focus ? `Reading · ${focus.name}${focus.note ? ` (${focus.note})` : ""}` : `Range · ${channel.name}`}</span>
            <strong>{reading}</strong>
          </div>
          {TICKS.map((t) => (
            <span key={t} className={`scale-tick${t % 50 === 0 ? " is-major" : ""}`} style={{ left: `${(t / MAX) * 100}%` }}>
              {t % 50 === 0 && <b>${t}</b>}
            </span>
          ))}
          {MARKS.map((m, k) => {
            const on = m.ch === channel.id;
            const hot = on && focus === m.s;
            return (
              <span
                key={k}
                className={`scale-mark${on ? " is-on" : ""}${hot ? " is-hot" : ""}`}
                style={{ left: `${((m.s.price as number) / MAX) * 100}%`, ["--lane" as string]: m.lane }}
                aria-hidden="true"
              />
            );
          })}
          {focus && focus.price !== null && (
            <span className="scale-needle" style={{ left: `${(focus.price / MAX) * 100}%` }} aria-hidden="true" />
          )}
        </div>
        <div className="scale-var" aria-hidden="true">
          <span>VAR</span>
          {VARIABLE.map((v, k) => (
            <i key={k} className={v.ch === channel.id ? "is-on" : ""} />
          ))}
        </div>
        <figcaption className="mono">
          <span>
            Fig. 1. All {MARKS.length + VARIABLE.length} listed services on one scale. Lit marks: {channel.name}.
          </span>
          <span>USD · direct-pay · no insurance billed</span>
        </figcaption>
      </figure>

      <div className="ledger-body">
        <div className="ledger-tabs" role="tablist" aria-label="Service channels" aria-orientation="vertical" onKeyDown={onKey}>
          {CHANNELS.map((c, i) => (
            <button
              key={c.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`${uid}-tab-${c.id}`}
              aria-selected={i === active}
              aria-controls={`${uid}-panel`}
              tabIndex={i === active ? 0 : -1}
              className="ledger-tab"
              onClick={() => {
                setActive(i);
                setHover(null);
              }}
            >
              <span className="mono ledger-code">{c.code}</span>
              <span className="ledger-tabname">{c.name}</span>
              <span className="mono ledger-count">{String(c.services.length).padStart(2, "0")}</span>
            </button>
          ))}
        </div>

        <div className="ledger-panel" role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${channel.id}`} key={channel.id}>
          <p className="ledger-blurb">{channel.blurb}</p>
          <ul className="ledger-rows" onMouseLeave={() => setHover(null)}>
            {channel.services.map((s, i) => (
              <li
                key={s.name + i}
                className={`ledger-row${hover === i ? " is-hot" : ""}${s.price === null ? " is-var" : ""}`}
                onMouseEnter={() => setHover(i)}
                style={{ ["--i" as string]: i }}
              >
                <span className="ledger-name">
                  {s.name}
                  {s.note && <small className="mono">{s.note}</small>}
                </span>
                <span className="ledger-leader" aria-hidden="true" />
                <span className="ledger-price mono">{s.label}</span>
              </li>
            ))}
          </ul>
          <a className="btn btn--fluoro" href={SITE.booking} target="_blank" rel="noopener">
            Book: {channel.name} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </div>
  );
}
