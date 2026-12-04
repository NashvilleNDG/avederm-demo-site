"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

const RAD = Math.PI / 180;
const TZ = "America/Chicago";

// Low-precision solar position, computed locally in the browser (no data leaves the page).
function altitude(ms: number) {
  const d = ms / 86400000 + 2440587.5 - 2451545.0;
  const g = ((357.529 + 0.98560028 * d) % 360) * RAD;
  const q = (280.459 + 0.98564736 * d) % 360;
  const L = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD;
  const e = (23.439 - 0.00000036 * d) * RAD;
  const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L));
  const dec = Math.asin(Math.sin(e) * Math.sin(L));
  const gmst = (18.697374558 + 24.06570982441908 * d) % 24;
  const ha = (gmst + SITE.lng / 15) * 15 * RAD - ra;
  const la = SITE.lat * RAD;
  return Math.asin(Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(ha)) / RAD;
}

const time = (ms: number) =>
  new Intl.DateTimeFormat("en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit" }).format(ms);

function midnight(now: number) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone: TZ, hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23" })
      .formatToParts(now)
      .filter((x) => x.type !== "literal")
      .map((x) => [x.type, +x.value]),
  );
  return now - ((p.hour * 60 + p.minute) * 60 + p.second) * 1000;
}

type Day = { alt: number; rise: number; set: number; peakT: number; peak: number; frac: number };

function read(now: number): Day | null {
  const m0 = midnight(now);
  let rise = 0, set = 0, peak = -90, peakT = m0, prev = altitude(m0);
  for (let i = 1; i <= 288; i++) {
    const t = m0 + i * 300000;
    const a = altitude(t);
    if (prev <= 0 && a > 0) rise = t;
    if (prev > 0 && a <= 0) set = t;
    if (a > peak) [peak, peakT] = [a, t];
    prev = a;
  }
  if (!rise || !set) return null;
  return { alt: altitude(now), rise, set, peak, peakT, frac: (now - rise) / (set - rise) };
}

export default function SunToday() {
  const [d, setD] = useState<Day | null>(null);
  useEffect(() => {
    const tick = () => setD(read(Date.now()));
    tick();
    const id = window.setInterval(tick, 60000);
    return () => window.clearInterval(id);
  }, []);

  // arc from sunrise (left) to sunset (right); the sun sits where it is right now
  const up = d ? d.frac > 0 && d.frac < 1 : false;
  const f = d ? Math.min(1, Math.max(0, d.frac)) : 0.5;
  const ang = Math.PI * (1 - f);
  const cx = 160 + 130 * Math.cos(ang);
  const cy = 150 - 120 * Math.sin(ang);

  const line = !d
    ? "Calculating today’s sun over Midtown…"
    : !up
      ? "The sun has set over Midtown. A calm moment to plan your next skin exam."
      : d.alt > 50
        ? "The sun is high: the part of the day when UV exposure is generally greatest."
        : "The sun is up. Daylight carries UV, even on mild or cloudy days.";

  return (
    <div className="sun-card">
      <p className="eyebrow">
        <span className="dot" /> Today over Midtown Nashville
      </p>
      <svg viewBox="0 0 320 170" className="sun-arc" role="img" aria-label="The sun's path across today's sky over Midtown Nashville">
        <defs>
          <linearGradient id="arcg" x1="0" x2="1">
            <stop offset="0" stopColor="#E8D7BC" />
            <stop offset="0.5" stopColor="#B8955F" />
            <stop offset="1" stopColor="#E8D7BC" />
          </linearGradient>
          <radialGradient id="sung">
            <stop offset="0" stopColor="#F6D9A0" />
            <stop offset="1" stopColor="#F6D9A0" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path d="M30 150 A130 120 0 0 1 290 150" fill="none" stroke="url(#arcg)" strokeWidth="1.5" strokeDasharray="2 6" strokeLinecap="round" />
        <line x1="14" x2="306" y1="150" y2="150" stroke="#D9CDBA" />
        {d && up && (
          <g>
            <circle cx={cx} cy={cy} r="26" fill="url(#sung)" />
            <circle cx={cx} cy={cy} r="9" fill="#C9A066" />
          </g>
        )}
      </svg>
      <div className="sun-times">
        <div>
          <span>Sunrise</span>
          <b>{d ? time(d.rise) : "–"}</b>
        </div>
        <div>
          <span>Sun height now</span>
          <b>{d ? `${Math.max(0, d.alt).toFixed(0)}°` : "–"}</b>
        </div>
        <div>
          <span>Sunset</span>
          <b>{d ? time(d.set) : "–"}</b>
        </div>
      </div>
      <p className="sun-line" aria-live="polite">
        {line}
        {d && up && <> Highest today around {time(d.peakT)}.</>}
      </p>
    </div>
  );
}
