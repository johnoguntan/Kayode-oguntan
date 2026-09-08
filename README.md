# Kay Oguntan — portfolio site

Next.js 14 (App Router) + TypeScript + Tailwind. Two routes: `/` (bio, work
feed teaser, stack, experience, now, contact) and `/work` (full case-by-case
feed with placeholder image slots).

## Before this ships, fill in

All of these are marked with `[[double brackets]]` in `src/lib/content.ts`,
or as `undefined` links you can see in that file:

1. **Brand name.** `BRAND.studioName` — set it to whichever you land on
   (Lowzy or Akrivos Agency) and flip `showStudioName` to `true` if you want
   it next to your name in the nav. Leave it as-is to skip a studio name
   entirely.
2. **Contact links.** `CONTACT.email`, `.github`, `.resume`, `.linkedin` in
   `src/lib/content.ts`. Drop your resume PDF in `/public/resume.pdf` and
   point `CONTACT.resume` at `/resume.pdf`.
3. **Project screenshots and demo links.** Each entry in `PROJECTS` has an
   `imagePlaceholder` describing what shot to drop in, and a `links.demo` /
   `links.repo` that's `undefined` until you have a real URL. Once you have
   an image, swap the placeholder `<div>` in `src/components/work-feed.tsx`
   for a real `next/image`.
4. **Testimonials.** No `proof` line is filled in for any project — add one
   only once you have a real, attributable quote (Sam on Allsenadro,
   Benjamin on SmartParcel). The UI slot is already there
   (`project.proof` in `work-feed.tsx`).
5. **Company links in the bio.** `Lightbulb Concept` and `Techvault` are
   plain text in `src/app/page.tsx` because no public URL was confirmed —
   wrap them in a `<Link>` once you have one, matching how Burti/Allsenadro
   already link internally.

## What was deliberately left out

Per the brief: no German language line (not confirmed as genuinely
conversational), and no Lightbulb Concept satisfaction/conversion stats
(unconfirmed source). Add either back in `src/lib/content.ts` /
`src/app/page.tsx` once they're verifiable.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
```

Deploys straight to Vercel (`vercel deploy`) once pushed to a git repo.

## The signature flourish

Press `/` anywhere on the site for a small terminal-style panel (`whoami`,
`cat now.txt`) — a nod to being an engineer rather than a decorative
animation. Lives in `src/components/shortcuts-overlay.tsx`.
