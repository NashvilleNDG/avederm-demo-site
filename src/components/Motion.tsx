"use client";

import { useEffect } from "react";

/*
 * One motion system for the whole page, loaded after first paint:
 *   Lenis smooth scroll + GSAP ScrollTrigger + SplitText.
 *
 *   [data-reveal="lines"]  headline lines rise out of a mask, softly staggered
 *   [data-reveal="fade"]   gentle fade-up (children stagger when [data-stagger])
 *   [data-reveal="image"]  rounded clip-path opening + inner image settling from 1.18× to 1×
 *   [data-parallax="n"]    slow vertical drift of an inner image while in view
 *   [data-count]           count-up from 0
 *   [data-magnetic]        buttons lean toward the cursor
 *   .hero-window           the hero frame opens to full-bleed as you scroll
 *   [data-progress]        a hairline that fills with scroll progress of its section
 *
 * prefers-reduced-motion: nothing here runs, and nothing is ever hidden.
 */
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.remove("m");
      return;
    }

    let killed = false;
    let cleanup = () => {};

    const start = async () => {
      const [{ gsap }, { ScrollTrigger }, { SplitText }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("gsap/SplitText"),
        import("lenis"),
      ]);
      if (killed) return;
      gsap.registerPlugin(ScrollTrigger, SplitText);
      root.classList.add("m-live");

      // ── smooth scroll ──
      const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95, touchMultiplier: 1.2 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const onAnchor = (e: MouseEvent) => {
        const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
        if (!a) return;
        const id = a.getAttribute("href")!;
        const el = id === "#top" ? document.body : document.querySelector<HTMLElement>(id);
        if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el, { offset: id === "#top" ? 0 : -24, duration: 1.4 });
        history.replaceState(null, "", id);
      };
      document.addEventListener("click", onAnchor);
      const stopLenis = () => (root.classList.contains("menu-open") ? lenis.stop() : lenis.start());
      const mo = new MutationObserver(stopLenis);
      mo.observe(root, { attributes: true, attributeFilter: ["class"] });

      const ctx = gsap.context(() => {
        // play a paused tween once its element reaches `start`, however the visitor gets there
        // (wheel, anchor jump, restored scroll position, landing exactly at the page end)
        const when = (el: Element, start: string, anim: gsap.core.Animation) => {
          let fired = false;
          const play = () => {
            if (fired) return;
            fired = true;
            anim.play();
          };
          ScrollTrigger.create({
            trigger: el,
            start,
            end: "max",
            onEnter: play,
            onLeave: play,
            onRefresh: (self) => {
              if (self.scroll() >= self.start) play();
            },
          });
        };

        // ── line reveals ──
        gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
          const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "sl" });
          gsap.set(el, { opacity: 1 });
          when(el, "top 88%", gsap.from(split.lines, { yPercent: 112, duration: 1.25, ease: "expo.out", stagger: 0.11, paused: true }));
        });

        // ── fades ──
        gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
          const targets = el.hasAttribute("data-stagger") ? Array.from(el.children) : [el];
          gsap.set(el, { opacity: 1 });
          when(el, "top 90%", gsap.from(targets, { y: 34, opacity: 0, duration: 1.1, ease: "power3.out", stagger: 0.09, paused: true }));
        });

        // ── image reveals ──
        gsap.utils.toArray<HTMLElement>('[data-reveal="image"]').forEach((el) => {
          const img = el.querySelector("img");
          gsap.set(el, { opacity: 1 });
          const tl = gsap.timeline({ paused: true });
          tl.fromTo(
            el,
            { clipPath: "inset(9% 7% 9% 7% round 28px)" },
            { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.7, ease: "expo.out", clearProps: "clipPath" },
          );
          if (img) tl.fromTo(img, { scale: 1.2 }, { scale: 1, duration: 2, ease: "expo.out" }, 0);
          when(el, "top 90%", tl);
        });

        // ── parallax ──
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amt = parseFloat(el.dataset.parallax || "8");
          const img = el.querySelector("img") ?? el;
          gsap.fromTo(
            img,
            { yPercent: -amt, scale: 1.12 },
            { yPercent: amt, scale: 1.12, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });

        // ── count-ups ──
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const end = parseFloat(el.dataset.count || "0");
          const o = { v: 0 };
          el.textContent = "0";
          when(
            el,
            "top 90%",
            gsap.to(o, { v: end, duration: 2.2, ease: "power3.out", paused: true, onUpdate: () => (el.textContent = Math.round(o.v).toString()) }),
          );
        });

        // ── hero window opens to full-bleed ──
        const win = document.querySelector<HTMLElement>(".hero-window");
        if (win) {
          // start inset to the page gutter, finish edge to edge
          const gutter = parseFloat(getComputedStyle(win).paddingLeft) || 24;
          gsap.fromTo(
            win,
            { "--inset": `${gutter}px`, "--radius": "28px" },
            {
              "--inset": "0px",
              "--radius": "0px",
              ease: "none",
              // the hero sits at the top of the page: open it over the first part of the scroll
              scrollTrigger: { trigger: win, start: 0, end: () => window.innerHeight * 0.55, scrub: 0.6 },
            },
          );
        }

        // ── progress hairlines ──
        gsap.utils.toArray<HTMLElement>("[data-progress]").forEach((el) => {
          gsap.fromTo(
            el,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top 60%", end: "bottom 60%", scrub: true },
            },
          );
        });
      });

      // ── magnetic buttons (fine pointers only) ──
      const mags: (() => void)[] = [];
      if (window.matchMedia("(pointer: fine)").matches) {
        document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.45)" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.45)" });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            xTo((e.clientX - (r.left + r.width / 2)) * 0.28);
            yTo((e.clientY - (r.top + r.height / 2)) * 0.36);
          };
          const leave = () => {
            xTo(0);
            yTo(0);
          };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          mags.push(() => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
          });
        });
      }

      // fonts, images and tab panels change the page height: re-measure triggers whenever it settles
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      let rt = 0;
      let lastH = document.body.scrollHeight;
      const ro = new ResizeObserver(() => {
        const h = document.body.scrollHeight;
        if (Math.abs(h - lastH) < 2) return;
        lastH = h;
        window.clearTimeout(rt);
        rt = window.setTimeout(() => ScrollTrigger.refresh(), 160);
      });
      ro.observe(document.body);

      cleanup = () => {
        ro.disconnect();
        window.clearTimeout(rt);
        ctx.revert();
        mags.forEach((f) => f());
        gsap.ticker.remove(tick);
        lenis.destroy();
        mo.disconnect();
        document.removeEventListener("click", onAnchor);
      };
    };

    // start after the page is interactive, so motion never delays first paint
    const go = () => {
      const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 120));
      ric(() => start().catch(() => root.classList.remove("m")), { timeout: 900 });
    };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });

    return () => {
      killed = true;
      window.removeEventListener("load", go);
      cleanup();
    };
  }, []);

  return null;
}
