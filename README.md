# Avenue Dermatology: "Loupe"

A one-page site for Avenue Dermatology (Nashville, TN), designed as a dermatoscope. Concepts and rationale are in [CONCEPTS.md](CONCEPTS.md).

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start   # production check
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel, choose **Add New → Project**, import the repo, and keep the detected **Next.js** defaults (no env vars needed).
3. Add the domain `avederm.co` under **Settings → Domains**. `metadataBase`, the canonical URL, the sitemap and the JSON-LD all assume `https://avederm.co`; change `SITE.url` in `src/lib/site.ts` if that differs.

Or from the CLI: `npx vercel` (preview), then `npx vercel --prod`.

## Where things live

| What | File |
| --- | --- |
| All clinic facts, prices, FAQ | `src/lib/site.ts` (single source; JSON-LD reads from it too) |
| WebGL lens / skin field | `src/components/LoupeField.tsx` |
| Price scale ("The Ledger") | `src/components/Ledger.tsx` |
| Live sun altitude ("Overhead") | `src/components/Overhead.tsx` |
| Page sections | `src/app/page.tsx` |
| Metadata + MedicalClinic/Physician/FAQ JSON-LD | `src/app/layout.tsx` |
| OG image (generated at build) | `src/app/opengraph-image.tsx` |

## Before launch

- **Photos:** two portrait slots in the Observers section are marked "Photo slot". Replace `.plate-photo` with real portraits (`next/image`, roughly 1600×1000).
- **Coordinates:** `SITE.lat/lng` are approximate for 1800 West End Ave. Confirm them against Google Maps; they drive the live sun chart and the `geo` schema.
- No testimonials were added; nothing in the copy claims outcomes.

## Performance / accessibility notes

- WebGL boots after `load` + idle, renders at a capped pixel budget, lowers resolution if frames run slow, and pauses off-screen or in hidden tabs. Software-GL devices and `prefers-reduced-motion` get a still frame that only redraws when the lens moves.
- Local Lighthouse (production build): desktop 100/100/100/100; mobile 96/100/100/100.
