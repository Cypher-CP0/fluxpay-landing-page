# FluxPay Landing Page

A premium, dark-themed marketing site for FluxPay — a non-custodial crypto
payment gateway. Built with Next.js (App Router), TypeScript, Tailwind CSS,
Framer Motion, GSAP + ScrollTrigger, Lenis smooth scrolling, and React Three
Fiber.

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
app/                    # App Router entry (layout + page)
components/
  ui/                   # Reusable primitives (Button, GlassCard, Navbar, ...)
  sections/             # One component per landing page section
  animations/           # Motion utilities (SmoothScroll, Reveal, PaymentFlow, ...)
  three/                # React Three Fiber scene (hero card, nodes, particles)
hooks/                  # useMouseParallax, usePrefersReducedMotion
lib/                    # cn() helper, GSAP plugin registration
constants/              # All page copy and data in one place
types/                  # Shared TypeScript interfaces
styles/                 # Tailwind globals + design tokens
public/                 # Static assets
```

## Notes

- **Content lives in `constants/index.ts`** — copy, pricing, FAQs, code
  samples, and social links can all be edited without touching components.
- **Smooth scrolling** is provided by Lenis and synced with GSAP
  ScrollTrigger in `components/animations/SmoothScroll.tsx`.
- **Accessibility**: every animation respects `prefers-reduced-motion`,
  focus states are visible, and interactive elements have labels.
- **3D scene** is dynamically imported client-side only, so it never blocks
  first paint; a lightweight glow renders while it loads.

## Realistic Earth (optional)

The hero globe ships with a procedurally generated stylized Earth so it
always renders with zero downloads. To switch to a photorealistic Earth,
drop three equirectangular maps into `public/textures/`:

| File | Content | Source |
| --- | --- | --- |
| `earth-day.jpg` | Daytime color (Blue Marble) | [NASA Visible Earth](https://visibleearth.nasa.gov/collection/1484/blue-marble) (public domain) |
| `earth-night.jpg` | Night city lights (Black Marble) | [NASA Earth Observatory](https://earthobservatory.nasa.gov/features/NightLights) |
| `earth-clouds.jpg` | White clouds on black | [Solar System Scope](https://www.solarsystemscope.com/textures/) (CC BY 4.0) |

Solar System Scope also hosts all three as `2k_earth_daymap.jpg`,
`2k_earth_nightmap.jpg`, and `2k_earth_clouds.jpg` — download, rename,
done. Prefer the 2K versions (~1 MB each); 8K adds 20+ MB of page weight
for marginal gain at hero size. The component detects the files at
runtime and falls back to the procedural planet if any are missing.
