# Direction: "Daylight"

**Idea:** a calm, light-filled consultation room. Ivory walls, warm wood, late-morning sun, and a physician who has time
for you. The site should feel like stepping into that room: bright, warm, trustworthy and human.

## Visual system

- **Palette:** ivory `#FBF8F3`, porcelain white, linen `#F2ECE3`, charcoal ink `#1F1C19`, warm stone text `#6B645B`,
  champagne gold `#B8955F` for hairlines and icons, deeper gold `#8C6B3E` for gold text (AA on ivory), and espresso
  `#2B2621` for the floating nav pill.
- **Type:** Cormorant Garamond for headlines, with the second line of each heading in gold italic. Inter for everything
  you read. Uppercase eyebrows with a gold hairline and an "01 /" counter.
- **Shape:** 22–28px rounded images and cards, soft long shadows, generous whitespace.

## Motion

- **Hero:** four photographs crossfade with a slow Ken Burns drift inside a rounded window. As you scroll, the window
  opens to full-bleed. The headline rises line by line, CSS-only.
- **Reveals:** headings rise out of line masks, images open from an inset rounded clip while settling from 1.2× to 1×,
  copy fades up with a soft stagger, and figures count up.
- **Pinned journey:** the image stage stays fixed while Consult, Assess, Treat and Follow up highlight in turn, with a gold
  progress rail.
- **Details:** an infinite italic marquee of services, magnetic gold buttons, underline links that redraw on hover, and
  a tab counter ("01 / 05") that rolls when you switch areas of care.

## Honesty rules this design keeps

- Every number on the page comes from the clinic's own information: 2 providers, 21 listed services, the $225 new-patient
  visit, and 8am–4pm hours. There are no ratings, awards or "years of experience."
- Provider portraits are the clinic's real photos, never stock. Testimonials are sample text, labelled as such, to be replaced with real reviews. There are no before/after or
  patient photos.
- Every "Book" button goes to `https://avederm.janeapp.com`.

## Earlier direction

"Loupe" (dark, dermatoscope and WebGL) was the first build. The client asked for a brighter, warmer, more human site, so
it was replaced. It is kept at git tag `dark-loupe`.
