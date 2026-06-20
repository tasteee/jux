# Rouge — Esthetician Studio Site

Single-page marketing site for a premium esthetician/skincare studio. React + TypeScript + Vite, styled with Tailwind CSS v4, animated with Framer Motion (`motion`), smooth-scrolled with Lenis.

All copy, the "Rouge" brand name, and image placeholders are stand-ins — swap in real photography, copy, pricing, and contact details before launch.

## Stack

- **React 19 + TypeScript + Vite** — component architecture, no web components (a single-owner marketing site has no use for cross-framework interop, so the extra complexity wasn't worth it).
- **Tailwind CSS v4** (`@tailwindcss/vite`) — utility classes for styling, design tokens defined in `src/index.css` via `@theme`.
- **Framer Motion (`motion`)** — scroll-triggered reveals, parallax, magnetic buttons, marquee.
- **Lenis** — smooth-scroll easing.

## Structure

- `src/components/Reveal.tsx` — `Reveal` (fade/rise on scroll) and `RevealText` (per-word mask reveal) primitives used throughout.
- `src/components/Magnetic.tsx` — cursor-attraction wrapper for CTA buttons.
- `src/components/*` — one file per page section (Hero, Philosophy, Services, About, Gallery, Testimonials, Booking, Footer), composed in `src/App.tsx`.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
