# Alister Almeida — Portfolio

Cinematic, scroll-driven portfolio for a senior performance marketer.
Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger · Lenis · Framer Motion · React Three Fiber + drei.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Editing content

All copy, stats, case studies, experience entries, and contact info live in
[`content/site.ts`](content/site.ts) — edit there, no component changes needed.

## Logos

Drop official logo files into `public/logos/` and point the matching
`logo` field in `content/site.ts` at them (e.g. `"/logos/boomerangfx.svg"`).
Until then, entries show an initials monogram fallback. SVG preferred
(enables the draw-on reveal); PNG/WebP also supported (clip/scale reveal).

## Design tokens

The full palette (one amber/gold accent on near-black) and font mappings
live in the token block at the top of [`app/globals.css`](app/globals.css) —
swap colors there and the whole site follows.

## Deployment

Push to GitHub and import into Vercel (framework preset: Next.js, no env
vars required). Exact commands are provided at the end of the build.
