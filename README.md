# TOMY — Premium AI Marketing OS

A pixel-faithful, motion-rich Next.js recreation of the **TOMY** Figma design — built with Next.js 15 App Router, TypeScript, TailwindCSS, Framer Motion, GSAP, and Lenis smooth scrolling.

> Hebrew (RTL) marketing site for an AI marketing automation platform aimed at premium SMBs.

## Stack

- **Next.js 15** (App Router, React 19 RC)
- **TypeScript** — strict
- **TailwindCSS** with a custom token system extracted from the Figma palette
- **Framer Motion** — UI transitions, reveals, choreography
- **GSAP** — available for complex ScrollTrigger timelines
- **Lenis** — buttery-smooth scrolling (respects `prefers-reduced-motion`)
- **shadcn/ui-style primitives** — composable, minimal

## Install

```bash
cd "D:\claude mcp to elementor\tomy"
npm install
npm run dev
```

Open http://localhost:3000.

## Architecture

```
app/
  layout.tsx           Root layout, Hebrew RTL, fonts, smooth-scroll provider
  page.tsx             Composes the homepage sections in order
  globals.css          Tailwind layers + design system base
components/
  sections/            One file per visual section (Hero, FourReasons, …)
  animations/          Reusable Framer Motion wrappers (Reveal, StaggerGroup, AmbientBackdrop)
  ui/                  Primitives (MagneticButton, Badge)
  providers/           Smooth-scroll provider
hooks/                 useLenis, useMagnetic, useMouseParallax
lib/
  motion.ts            Shared easing + duration + variant presets
  utils.ts             cn() helper
```

## Design tokens

Palette extracted from the Figma file:

| Token        | Value      | Use                                    |
| ------------ | ---------- | -------------------------------------- |
| `ink-900`    | `#000F1D`  | deepest navy                           |
| `ink-800`    | `#001C32`  | base background (`fill` from Figma)    |
| `ink-700`    | `#002544`  |                                        |
| `ink-600`    | `#00325A`  | mid navy (gradient stop)               |
| `brand`      | `#006BC0`  | primary brand blue                     |
| `brand-300`  | `#5BA3E0`  | accent / highlights                    |
| `cream-50`   | `#FBFAF6`  | light section background               |
| `accent-*`   | mint/peach/lilac/sky — light-card tints |             |

Hero uses `linear-gradient(137deg, #001C32, #00325A, …)` matching the original.

## Motion system

Everything goes through a single source of truth (`lib/motion.ts`) so every animation feels like one product:

- **`ease.out` = `[0.16, 1, 0.3, 1]`** — Apple-style "sharp out, soft settle"
- **`fadeUp`, `blurUp`, `stagger`, `scaleIn`** — reusable variants
- **Lenis** drives global scroll smoothness; sections compute their own scroll-progress when needed.
- **Mouse parallax / magnetic buttons** — disabled automatically for coarse pointers + reduced-motion users.

## Performance notes

- Only GPU-friendly transforms (`translate3d`, `opacity`, `filter`).
- All loops use `requestAnimationFrame` with cleanup on unmount.
- Fonts loaded via `next/font` (`Rubik` + `Heebo`, Hebrew subset).
- `optimizePackageImports` set for `framer-motion` and `lucide-react`.
- Respects `prefers-reduced-motion` everywhere.

## Sections built

1. **Navbar** — sticky, blurs on scroll, magnetic CTA, RTL.
2. **Hero** — fanned-cards animation + Hebrew display headline + ambient backdrop.
3. **LogoStrip** — infinite marquee of brand names.
4. **WhatIsTomy** — 4 audience-tinted cards on cream.
5. **FourReasons** — large headline + dark stat card with rotating globe.
6. **Capabilities** — "עם TOMY" three-column feature row (Smart Control / SDR Agent / Content Machine).
7. **PremiumSMBs** — animated rays + 4-stat grid + scrolling watermark.
8. **HowItWorks** — vertical scroll-progress timeline (4 steps).
9. **Community** — event/conference image + cohort stats.
10. **Testimonials** — three customer quotes.
11. **CTA** — orbiting planet + final demo button.
12. **Footer** — large TOMY mark + four-column sitemap + newsletter form.

## Notes / divergences

The Figma file contained no exported variables, and several frames were rendered as flattened SVG paths. Tokens above were inferred from the visible fills (`rgba(0,107,192,1)`, `rgba(0,50,90,1)`, `#001C32`) and the 137° linear gradient on the root frame.
