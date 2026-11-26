# Project instructions

## Overview

Landing page project scaffolded with Vite + React + TypeScript, Tailwind CSS v4, Framer Motion, and Lenis. No page sections have been built yet.

## Commands

- `npm run dev` — start the Vite dev server
- `npm run build` — typecheck with `tsc -b`, then build for production
- `npm run lint` — run oxlint

## Structure

- `src/App.tsx` — root component; wraps the app in `SmoothScroll`
- `src/components/layout/SmoothScroll.tsx` — Lenis setup (root instance, `autoRaf`, smooth wheel, anchors)
- `src/components/ui/` — reusable UI primitives
- `src/sections/` — landing-page sections
- `src/hooks/` — shared hooks
- `src/lib/motion.ts` — shared Framer Motion presets
- `src/styles/tokens.css` — single source of truth for design tokens (colors, fonts, layout)
- `src/styles/fonts.css` — self-hosted `@font-face` declarations (Cinzel Decorative)
- `src/index.css` — Tailwind import, `@theme inline` token-to-utility mapping, `container-site` utility, base styles

## Rules

- Stack: Vite + React + TS + Tailwind v4 + Framer Motion + Lenis.
- Only edit design values in `src/styles/tokens.css`; never hardcode colors or fonts in components.
- Use the presets in `src/lib/motion.ts` for animations; add new presets there.
- Animate transform and opacity only; respect `prefers-reduced-motion`.
- Build one section at a time in `src/sections/`; keep components small and reusable.
- Mobile-first and responsive on every section.
- Convert every raster image asset (`.png`, `.jpg`, `.jpeg`, `.gif`) to WebP before adding it to the project; never ship unoptimized originals. Target quality ~80 and dimensions at most 2× the largest rendered size. Keep SVGs as SVG.
