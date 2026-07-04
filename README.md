# Anushree N — Portfolio (Next.js + Tailwind CSS)

Same design as the HTML version, rebuilt with Next.js (App Router), Tailwind CSS,
and Framer Motion for scroll animations.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build for production

```bash
npm run build
npm start
```

## Structure

- `app/` — root layout, global styles, and the page entry point
- `components/` — one component per section (Hero, About, Experience,
  Flagship project, Projects grid, Skills, Achievements, Contact/footer)
  plus `Pipeline.tsx` (the animated EduPing diagram) and `Reveal.tsx`
  (scroll-reveal animation wrapper built on Framer Motion)
- `tailwind.config.ts` — custom color tokens (bg, panel, ink, amber, teal, etc.)

## Editing content

All copy lives directly inside each component file in `components/` —
update text, links, or stats there. To change colors, edit the `colors`
object in `tailwind.config.ts`.

## Deploying

Push to GitHub and import the repo on [Vercel](https://vercel.com/new) —
zero config needed, it will detect Next.js automatically.
