"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    k: "Consult",
    t: "We start by listening: your concerns, your history and what you hope for, with time for every question.",
    img: "/images/journey-consult.jpg",
    alt: "A provider listening to a patient in a calm, bright consultation room",
  },
  {
    k: "Assess",
    t: "A careful, thorough examination by a board-certified provider, so your plan rests on diagnostic confidence.",
    img: "/images/skin-check-magnifier.jpg",
    alt: "A close examination of a mole on the skin through a magnifying lens",
  },
  {
    k: "Treat",
    t: "A clear plan, explained in plain language, with the price known before anything begins.",
    img: "/images/journey-treat.jpg",
    alt: "A gloved clinician performing a gentle in-office treatment",
  },
  {
    k: "Follow up",
    t: "Skin changes over the years. We build a long-term relationship and see you through every next step.",
    img: "/images/journey-follow-skincare.jpg",
    alt: "Medical-grade skincare bottles arranged on an ivory surface",
  },
];

/* Pinned scroll story: the photograph stays put while the steps pass by;
   whichever step crosses the middle of the screen becomes active. */
export default function Journey() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }),
      { rootMargin: "-48% 0px -48% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="jr">
      <div className="jr-stage" aria-hidden="true">
        <div className="jr-frame">
          {STEPS.map((s, i) => (
            <div key={s.k} className={`jr-img${i === active ? " is-on" : ""}`}>
              <Image src={s.img} alt="" fill sizes="(max-width: 900px) 100vw, 46vw" quality={70} />
            </div>
          ))}
          <div className="jr-badge">
            <span>{String(active + 1).padStart(2, "0")}</span>
            <span className="jr-badge-k">{STEPS[active].k}</span>
          </div>
        </div>
      </div>

      <div className="jr-col">
        <span className="jr-rail" aria-hidden="true">
          <span className="jr-rail-fill" data-progress />
        </span>
        <ol className="jr-steps">
        {STEPS.map((s, i) => (
          <li
            key={s.k}
            data-i={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={`jr-step${i === active ? " is-on" : ""}`}
          >
            <div className="jr-mobile-img">
              <Image src={s.img} alt={s.alt} fill sizes="100vw" quality={70} />
            </div>
            <p className="jr-n">Step {String(i + 1).padStart(2, "0")}</p>
            <h3>{s.k}</h3>
            <p className="jr-t">{s.t}</p>
          </li>
        ))}
        </ol>
      </div>
    </div>
  );
}
