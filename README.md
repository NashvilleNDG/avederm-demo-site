# Avenue Dermatology: "Daylight"

A one-page site for Avenue Dermatology (Midtown Nashville): warm ivory and champagne gold, an editorial serif,
real-people photography and slow, cinematic motion. Design direction and rationale are in [CONCEPTS.md](CONCEPTS.md).
The earlier dark "Loupe" version is preserved at git tag `dark-loupe`.

## Run locally

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel, choose **Add New → Project**, import the repo, and keep the detected **Next.js** defaults (no env vars needed).
3. Add the domain `avederm.co` under **Settings → Domains**. `metadataBase`, the canonical URL, the sitemap and the
   JSON-LD all assume `https://avederm.co`; change `SITE.url` in `src/lib/site.ts` if that differs.

Or from the CLI: `npx vercel` (preview), then `npx vercel --prod`.

## Where things live

| What | File |
| --- | --- |
| All clinic facts, prices, care areas, FAQ | `src/lib/site.ts` (single source; the JSON-LD reads from it too) |
| Page sections, in order | `src/app/page.tsx` |
| Design system and every section's styles | `src/app/globals.css` |
| Motion (Lenis, GSAP ScrollTrigger, SplitText, magnetic buttons) | `src/components/Motion.tsx` |
| Pill nav and mobile menu | `src/components/Header.tsx` |
| Care & pricing tabs | `src/components/Services.tsx` |
| Pinned "Consult → Assess → Treat → Follow up" | `src/components/Journey.tsx` |
| Live sun-height card | `src/components/SunToday.tsx` |
| Click-to-load Google map | `src/components/MapFacade.tsx` |
| Metadata and MedicalClinic/Physician/FAQ JSON-LD | `src/app/layout.tsx` |
| Share image (generated at build) | `src/app/opengraph-image.tsx` |
| Photo list, sources and how to replace | [IMAGES.md](IMAGES.md) |

## Before launch

- **Provider portraits:** real portraits are in place. Higher-resolution versions (1400px+) would look sharper on retina screens.
- **Photography:** everything else is Unsplash placeholder stock. Swap files in `public/images/` using the same names.
- **Patient stories:** the three cards are clearly marked PLACEHOLDER. Replace only with genuine reviews shared with
  permission, or remove the section (`.words-sec` in `page.tsx`).
- **Coordinates:** `SITE.lat/lng` are approximate for 1800 West End Ave. Confirm them; they drive the sun card and the
  `geo` schema.

## Motion, performance and accessibility

- The hero headline and slideshow are CSS-only, so the largest paint never waits on JavaScript.
- GSAP and Lenis load after `load` plus idle time. Reveals are hidden only while motion is allowed, and a 4-second
  fallback shows everything if scripts fail.
- `prefers-reduced-motion`: no smooth scroll, no reveals, no slideshow, no marquee; everything is visible and static.
- The map loads Google's iframe only on click, so there are no third-party cookies on page load.
- Local Lighthouse (production build): mobile 94 / 100 / 100 / 100, desktop 100 / 100 / 100 / 100
  (performance / accessibility / best practices / SEO).
