# MAINSTREET — agency website

Editorial agency site built with Astro 7, TypeScript, Tailwind CSS v4, GSAP (+ ScrollTrigger), Lenis, Astro View Transitions and a lazily-loaded Three.js scene.

## Commands

```sh
npm install
npm run dev        # dev server (or: npx astro dev --background)
npm run build      # production build to ./dist
npx astro check    # TypeScript / Astro diagnostics
```

## Structure

```
src/
  data/projects.ts        # the 4 projects (hero panels, index, detail pages)
  data/capabilities.ts    # the 5 capability rows
  layouts/Base.astro      # head, fonts, header/menu/cursor/transition shell
  components/             # one section per component, script co-located
  lib/motion.ts           # gsap setup, shared ease, lifecycle helper
  lib/scroll.ts           # Lenis singleton
  lib/interactions.ts     # reveals, parallax, magnetic buttons, anchors
  scripts/system-object.ts# Three.js wireframe (dynamically imported)
public/images/            # placeholder photography (Pexels)
public/fonts/             # self-hosted Anton + Inter (variable)
```

## Replacing placeholder content

- **Projects**: edit `src/data/projects.ts`. Each entry drives the hero panel, the
  Selected Work index and its `/work/[slug]` page. Drop a new image into
  `public/images/` and point `image` at it (portrait-ish crops work best in the
  hero panels). Keep `accent` one of `coral | sage | blue | pink`.
- **Capabilities**: edit `src/data/capabilities.ts` (title, blurb, services, hover image).
- **Copy**: hero positioning line lives in `HeroProjectSlider.astro`; the studio
  statement in `AboutCollage.astro`; process steps in `DarkProcessSection.astro`;
  contact email in `ContactCTA.astro`, `FullscreenMenu.astro` and `Header.astro`.
- **Images** are royalty-free Pexels placeholders — replace them with real project
  photography at ~1600px wide, keeping the same filenames or updating the data files.

All animation respects `prefers-reduced-motion`; the intro plays fully once per
browser session (`sessionStorage: ms-intro-seen`).
