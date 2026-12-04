"use client";

import { useEffect } from "react";

/* Adds .is-in to every [data-scan] element as it enters the viewport.
   CSS turns that into an instrument "scan" wipe; reduced-motion users get the final state. */
export default function Scan() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-scan]");
    document.documentElement.classList.add("js-scan");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
