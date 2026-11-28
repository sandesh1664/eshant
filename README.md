# ARUN KC — Issue 01

Luxury editorial talent website for **Arun KC** — Actor · Model · Fitness Trainer · Martial Artist · Professional Barista · Creator. Abu Dhabi, UAE.

Built with Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion, Lenis and Lucide.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Editing content

| What | Where |
| --- | --- |
| All copy, stats, chapters, booking actions, WhatsApp | `src/lib/content.ts` |
| Photography registry + captions + contact sheet | `src/lib/images.ts` |
| Image files | `src/assets/images/` |

- **Stats** — each has `verified`. Unverified figures show a discreet footnote. Set to `true` once confirmed.
- **Experience** — add `year` / `place` to a chapter and the large year replaces the roman numeral.
- **Showreel** — place the video in `public/video/` and set `showreel.src` (e.g. `"/video/showreel-001.mp4"`). The custom player replaces the placeholder automatically.
- **Mood plates** — `mood-*.jpg` are atmospheric still-lifes (no people) standing in for fitness, martial-arts and coffee photography until real shoots are supplied. They are flagged `mood: true` and captioned "Mood plate". Replace the files (same names) or update `src/lib/images.ts`.

## Structure

```
src/
  app/            layout, page, global styles
  components/
    chrome/       Preloader, Nav, ScrollProgress, Cursor
    providers/    SmoothScroll (Lenis), Intro, Lightbox
    sections/     Hero → CoverStory → Profile → FiveWorlds → ModelPortfolio → Fitness
                  → MartialArts → Coffee → Experience → Proof → ContactSheet → Showreel
                  → NextIssue → FinalCover
    ui/           Reveal primitives, EditorialImage
  lib/            content.ts, images.ts
```
