# Kayode Oguntan — portfolio

Next.js 14 (App Router) · TypeScript · Tailwind. No animation library —
entrance motion is CSS-only (scroll-driven where supported) and content is
always in the HTML.

Routes: `/` · `/work` · `/work/[slug]` (one page per project with a `caseStudy`).

## How it's organised

- **All copy and facts live in `src/lib/content.ts`.** House rule: nothing
  invented. Every stat, date and skill traces to the CV (`public/resume.pdf`)
  or something Kay stated. Unwritten fields stay `undefined` and don't render.
- **Design tokens** are in `src/app/globals.css` (RGB channels, so Tailwind
  opacity modifiers work): warm paper and ink, near-black bands, and one
  pastel per kind of work — lavender = products, mint = cloud, butter =
  client web and the greeting. Green only ever means "live".
- **Type:** Pixelify Sans (self-hosted via `@fontsource/pixelify-sans`) for
  titles on chips only; Geist for reading; Geist Mono for labels.
- **The signature move:** words on chips. `.chip-sq` rounds into a pill on
  hover, `.chip-pill` squares off (`globals.css`). Shapes alternate in a row.
- **Shared primitives** are in `src/components/ui.tsx` — `Container`,
  `Chip`, `PixelTitle`, `SectionHeader`, `Status`, `Stack`.
- Years of experience are computed from `CAREER_START`, so they never go stale.

## Still to fill in (all in `src/lib/content.ts`)

1. **Case-study write-ups** — `problem`, `hardPart`, `result` marked `TODO(Kay)`
   for Burti, Allsenadro, SmartParcel and the AWS deployment.
2. **Screenshots** — Allsenadro, Interstate Securities, OSOAFOUNDATION. Drop a
   1600×1000 `.webp` in `public/work/` and set `image`.
3. **Links** — `links.demo` / `links.repo` per project (Wave$tar live URL; the
   AWS/Terraform repo once public).
4. **Booking link** — `CONTACT.booking` turns on "Book a call" everywhere.
5. **Testimonials** — `proof` per project, only with a real attributable quote.
6. **`NOW` / `NOW_UPDATED`** — refresh when things change.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check (includes lint + types)
```
