# FluxPay Landing Page

Marketing site for FluxPay, a non-custodial payment gateway on Solana.
A single scroll-driven page: a coil of coins that uncoils in the hero, payment
cards drifting past, a pinned three-step payment walkthrough, and a ring of
blades around the merchant dashboard.

Built with Next.js 14 (App Router), TypeScript, React Three Fiber + drei,
GSAP ScrollTrigger and Lenis.

## Getting started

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

## Project structure

```
app/
  layout.tsx            Fonts (Instrument Serif, Geist), starfield, smooth scroll
  page.tsx              The landing page: Hero, Drift, Steps, Finale
  docs/page.tsx         Docs placeholder
  globals.css           All styles and design tokens
  fonts/                Self-hosted Instrument Serif (OFL)
components/
  sections/             One component per scroll section
  three/                R3F scenes: CoinCoil, FinRing, shared SkyEnvironment
  Nav, Footer, Starfield, SmoothScroll, Tokens, Logo
hooks/                  useSectionProgress, useInView, useReducedMotion
lib/                    GSAP registration, shared pointer, math helpers
```

## How the scroll works

Each section is a tall `.track` with a `position: sticky` `.stage` inside it.
`useSectionProgress` attaches a ScrollTrigger from the section's top to its
bottom and writes 0..1 into a ref. The R3F scenes read that ref in `useFrame`
(damped), so scrolling never re-renders React. DOM motion (drifting cards,
hero copy, glows) uses scrubbed GSAP tweens on the same triggers.

WebGL loops pause when their section is off-screen, and idle motion and Lenis
are turned off for people who prefer reduced motion.

## Editing content

Copy lives directly in `components/sections/*`. Card numbers (invoice amounts,
balances, signatures) are demo data.
