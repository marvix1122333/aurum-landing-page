# Project instructions

## Overview

Landing page project scaffolded with Vite + React + TypeScript, Tailwind CSS v4, Framer Motion, and Lenis. The home page runs hero → ticker → collection row → 2026 grid → craftsmanship → technical stats → quote; React Router provides `/`, `/collection`, `/watch/:slug`, `/watch/:slug/order` (single-piece order), `/wishlist` and a 404.

## Commands

- `npm run dev` — start the Vite dev server
- `npm run build` — typecheck with `tsc -b`, then build for production
- `npm run lint` — run oxlint
- `npm run audit:responsive` — with the dev server on port 5173, load `/`, `/collection` (plain and filtered), a product page and the order page at 320–1920px, fail on horizontal overflow and save full-page shots to the OS temp folder (`aurum-shots`)
- `npm run images` — rebuild AVIF/WebP variants and the blur manifest from `public/images/**` with sharp; run it after adding or replacing a photograph
- `npm run framer:check` — typecheck the Framer component library on its own (`tsc -p framer/tsconfig.json`)
- `npm run framer:standalone` — rebuild `framer/standalone/*.tsx`, the single-file builds with theme, kit and CSS inlined (run after editing anything in `framer/`)
- `npm run framer:preview` — serve the code-component preview harness on port 5174 (`/framer/preview/index.html?section=hero`)

## Structure

- `src/App.tsx` — router: `/` (home), `/collection`, `/watch/:slug`, `/watch/:slug/order`, `/wishlist`, `*` (404), all inside `SmoothScroll`
- `src/components/layout/Layout.tsx` — shared shell (Header, `<Outlet />`, Footer); resets Lenis to the top on navigation and fades each page in
- `src/components/layout/Footer.tsx` — footer with catalogue, maison and contact columns
- `src/data/watches.ts` — the catalogue: single source of truth for products (slug, brand, name, ref, finish, price, original price, image, detail image, tagline, description, highlights, chapters, specs, derived gallery views)
- `scripts/build-images.mjs` — sharp pipeline behind `npm run images`; writes `public/images/optimized/` and `src/data/imageManifest.ts`
- `src/data/imageManifest.ts` — generated AVIF/WebP variants and inline blur placeholders (never edit by hand)
- `src/pages/` — routed pages (Home, CollectionPage, WatchPage, OrderPage, WishlistPage, NotFound)
- `src/pages/OrderPage.tsx` — single-piece order: details, delivery, payment preference and order summary; confirms in place with an order reference (no payment is taken online)
- `src/components/product/` — product gallery, fullscreen lightbox, private offer, enquiry dialog, wishlist, share, accordions, recently viewed and the mobile order bar
- `src/components/collection/` — sticky filter controls and the mobile filter bottom sheet
- `src/lib/collectionFilters.ts` — filter/sort model, URL query sync and the `useCollectionFilters` hook
- `src/components/layout/Header.tsx` — header and the mobile off-canvas drawer (focus trap, scroll lock, Escape/backdrop/route close)
- `scripts/responsive-audit.mjs` — Playwright overflow audit used by `npm run audit:responsive`
- `src/components/layout/SmoothScroll.tsx` — Lenis setup (root instance, `autoRaf`, smooth wheel, anchors)
- `src/components/ui/` — reusable UI primitives
- `src/sections/` — landing-page sections
- `src/hooks/` — shared hooks
- `src/lib/motion.ts` — shared Framer Motion presets
- `src/styles/tokens.css` — single source of truth for design tokens (colors, fonts, layout)
- `framer/` — Framer code-component library: `AurumTheme.ts` (tokens), `kit.tsx` (shared controls, hooks, artwork, `PieceCard`, injected CSS) and one default-exported section per file (Hero, Ticker, CollectionRow, CollectionGrid, Craftsmanship, TechnicalStats, Quote, SiteHeader, SiteFooter, ProductHero, OrderPanel); `framer/README.md` documents how to paste into Framer and every prop
- `framer/preview/` — local Vite + Playwright harness for the Framer components; `framer/framer.d.ts` only satisfies local typechecking (neither is copied into Framer)
- `framer/standalone/` — generated single-file builds (`Hero.tsx`, `SiteHeader.tsx`, …) with theme, kit and CSS inlined, so each one can be pasted into a Framer code file with no dependencies; produced by `standalone/build.mjs` (`npm run framer:standalone`), never edited by hand
- `src/styles/fonts.css` — self-hosted `@font-face` declarations (Cinzel Decorative)
- `src/index.css` — Tailwind import, `@theme inline` token-to-utility mapping, `container-site` utility, base styles

## Design rules

- Aesthetic: dark, warm, luxurious, editorial. Spacious and quiet. Generous whitespace, one idea per viewport.
- Layout: all content sits on one container (max-width 1280px, consistent side padding) and one 12-column grid. Left edges align across sections. Section vertical padding uses a single token (`--space-section: clamp(96px, 12vw, 160px)`). Spacing on an 8px scale only.
- Surfaces: 1px hairline borders and warm glows instead of drop shadows. Sharp corners; the signature button has one rounded corner as in the hero.
- Gold is restrained: eyebrows, prices, primary buttons, key accents. Never more than one large gold-filled element per viewport.
- Signature motifs to reuse on every page: gold-line eyebrow, outlined ghost numerals, outlined gold display word, serif italic accent, slow parallax.
- Type: Cinzel Decorative for display, Cormorant Garamond for names/prices/quotes, Manrope for UI and body, Anton for condensed labels.
- Consistency: every page uses the same Header, Footer, buttons, cards, and motion presets from `src/lib/motion.ts`. Never create a one-off style; extend tokens or components.
- Every product (cards in any section) links to its product page. Cards use the stretched-link pattern (the title is the link, its `::after` covers the card); buttons inside cards are separate links with a higher z-index. No nested interactive elements.

## Rules

- Stack: Vite + React + TS + Tailwind v4 + Framer Motion + Lenis.
- Only edit design values in `src/styles/tokens.css`; never hardcode colors or fonts in components.
- Use the presets in `src/lib/motion.ts` for animations; add new presets there.
- Animate transform and opacity only; respect `prefers-reduced-motion`.
- Responsive: use `dvh`/`svh` (never `vh`), `clamp()` for type and spacing, `aspect-ratio` on images, ≥44px tap targets, `env(safe-area-inset-*)` in fixed overlays, and `overflow-x: clip` on the root. Keep horizontal overflow at zero; verify with `npm run audit:responsive`.
- Build one section at a time in `src/sections/`; keep components small and reusable.
- Mobile-first and responsive on every section.
- Convert every raster image asset (`.png`, `.jpg`, `.jpeg`, `.gif`) to WebP before adding it to the project; never ship unoptimized originals. Target quality ~80 and dimensions at most 2× the largest rendered size. Keep SVGs as SVG.
