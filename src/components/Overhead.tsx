"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

const RAD = Math.PI / 180;
const TZ = "America/Chicago";

// Low-precision solar position (good to a fraction of a degree), computed locally.
function altitude(ms: number, lat: number, lng: number) {
  const d = ms / 86400000 + 2440587.5 - 2451545.0;
  const g = ((357.529 + 0.98560028 * d) % 360) * RAD;
  const q = (280.459 + 0.98564736 * d) % 360;
  const L = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD;
  const e = (23.439 - 0.00000036 * d) * RAD;
  const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L));
  const dec = Math.asin(Math.sin(e) * Math.sin(L));
  const gmst = (18.697374558 + 24.06570982441908 * d) % 24;
  const ha = ((gmst + lng / 15) * 15) * RAD - ra;
  const la = lat * RAD;
  return Math.asin(Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(ha)) / RAD;
}

const fmtTime = (ms: number) =>
  new Intl.DateTimeFormat("en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit", timeZoneName: "short" }).format(ms);

function localMidnight(now: number) {
  const p = new Intl.DateTimeFormat("en-US", { timeZone: TZ, hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23" })
    .formatToParts(now)
    .reduce<Record<string, number>>((a, x) => (x.type !== "literal" ? { ...a, [x.type]: +x.value } : a), {});
  return now - ((p.hour * 60 + p.minute) * 60 + p.second) * 1000;
}

type Reading = {
  now: number;
  alt: number;
  curve: string;
  x: number;
  y: number;
  peak: { alt: number; t: number };
  rise: number | null;
  set: number | null;
};

const W = 960, H = 300, PAD = 24, MAXALT = 90, MINALT = -30;
const ty = (a: number) => PAD + ((MAXALT - a) / (MAXALT - MINALT)) * (H - 2 * PAD);
const tx = (frac: number) => frac * W;

function read(now: number): Reading {
  const m0 = localMidnight(now);
  const pts: string[] = [];
  let peak = { alt: -90, t: m0 };
  let rise: number | null = null, set: number | null = null;
  let prev = altitude(m0, SITE.lat, SITE.lng);
  for (let i = 0; i <= 288; i++) {
    const t = m0 + i * 300000;
    const a = altitude(t, SITE.lat, SITE.lng);
    pts.push(`${i ? "L" : "M"}${tx(i / 288).toFixed(1)} ${ty(a).toFixed(1)}`);
    if (a > peak.alt) peak = { alt: a, t };
    if (i && prev <= 0 && a > 0) rise = t;
    if (i && prev > 0 && a <= 0) set = t;
    prev = a;
  }
  const alt = altitude(now, SITE.lat, SITE.lng);
  return { now, alt, curve: pts.join(""), x: tx((now - m0) / 86400000), y: ty(alt), peak, rise, set };
}

function status(alt: number) {
  if (alt >= 50) return "High sun: the time of day when UV exposure is generally greatest.";
  if (alt > 0) return "The sun is up. Daylight carries UV, even when it doesn’t feel strong.";
  return "The sun is below the horizon. A calm moment to book your next skin exam.";
}

export default function Overhead() {
  const [r, setR] = useState<Reading | null>(null);

  useEffect(() => {
    const tick = () => setR(read(Date.now()));
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  const open = tx(8 / 24), close = tx(16 / 24);

  return (
    <div className="overhead">
      <div className="overhead-read">
        <p className="mono kicker">Sun altitude over 1800 West End Ave · live</p>
        <p className="overhead-alt" aria-live="polite">
          {r ? (
            <>
              {r.alt >= 0 ? "+" : "−"}
              {Math.abs(r.alt).toFixed(1)}
              <span>°</span>
            </>
          ) : (
            <>
              ±00.0<span>°</span>
            </>
          )}
        </p>
        <p className="overhead-status">{r ? status(r.alt) : "Calculating the sun’s position for Midtown Nashville…"}</p>
        <dl className="overhead-dl mono">
          <div>
            <dt>Local time</dt>
            <dd>{r ? fmtTime(r.now) : "--:--"}</dd>
          </div>
          <div>
            <dt>Peak today</dt>
            <dd>{r ? `${r.peak.alt.toFixed(1)}° at ${fmtTime(r.peak.t).replace(/ [A-Z]{3}$/, "")}` : "--"}</dd>
          </div>
          <div>
            <dt>Sunrise / sunset</dt>
            <dd>
              {r && r.rise && r.set
                ? `${fmtTime(r.rise).replace(/ [A-Z]{3}$/, "")} / ${fmtTime(r.set).replace(/ [A-Z]{3}$/, "")}`
                : "--"}
            </dd>
          </div>
          <div>
            <dt>Position</dt>
            <dd>36.15°N · 86.80°W</dd>
          </div>
        </dl>
      </div>

      <figure className="overhead-chart">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Today's sun altitude over Midtown Nashville, with clinic hours from 8am to 4pm highlighted">
          <rect className="oh-hours" x={open} y={0} width={close - open} height={H} />
          {[90, 60, 30, 0, -30].map((a) => (
            <line key={a} className={a === 0 ? "oh-horizon" : "oh-grid"} x1={0} x2={W} y1={ty(a)} y2={ty(a)} />
          ))}
          {Array.from({ length: 25 }, (_, h) => (
            <line key={h} className="oh-hour" x1={tx(h / 24)} x2={tx(h / 24)} y1={H - 8} y2={H} />
          ))}
          {r && <path className="oh-curve" d={r.curve} />}
          {r && (
            <g className="oh-now" transform={`translate(${r.x} ${r.y})`}>
              <line y1={-r.y} y2={H - r.y} />
              <circle r="7" />
            </g>
          )}
        </svg>
        <div className="overhead-axis mono" aria-hidden="true">
          <span>12a</span>
          <span>6a</span>
          <span>12p</span>
          <span>6p</span>
          <span>12a</span>
        </div>
        <figcaption className="mono">
          <span className="swatch" /> Clinic hours, Mon–Fri 8am–4pm · curve: solar altitude today, computed in your browser
        </figcaption>
      </figure>
    </div>
  );
}
