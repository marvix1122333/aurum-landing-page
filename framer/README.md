# AURUM · Framer code-component library

The AURUM landing page rebuilt as a set of **Framer code components**. Each
section is a normal React/TSX component with `addPropertyControls`, so it drops
into a Framer canvas as a layer and everything visible — copy, prices, links,
images, colours, fonts, layout width — is editable from the properties panel.

This is not a native Framer rebuild. Dense interactions (the draggable rail,
filter tabs, lightbox, order form) stay inside the code components, which is
what makes them behave exactly like the site.

---

## Files

| File                    | Default export     | What it is                                              |
| ----------------------- | ------------------ | ------------------------------------------------------- |
| `AurumTheme.ts`         | —                  | Colour, font and layout tokens (mirrors `src/styles/tokens.css`) |
| `kit.tsx`               | —                  | Shared controls, hooks, artwork, `PieceCard`, and all CSS |
| `Hero.tsx`              | `Hero`             | Opening view: display headline, ghost numeral, watch, counted price |
| `Ticker.tsx`            | `Ticker`           | Specification marquee                                   |
| `CollectionRow.tsx`     | `CollectionRow`    | Draggable / scrollable "Our Collection" rail            |
| `CollectionGrid.tsx`    | `CollectionGrid`   | Filterable 2026 grid + closing catalogue tile           |
| `Craftsmanship.tsx`     | `Craftsmanship`    | Gold panel with live local-time dial and `{count}` copy |
| `TechnicalStats.tsx`    | `TechnicalStats`   | Four measurements with count-up and CSS instruments     |
| `Quote.tsx`             | `Quote`            | Word-by-word master watchmaker quote                    |
| `SiteHeader.tsx`        | `SiteHeader`       | Header, dropdown, mobile panel, optional sticky         |
| `SiteFooter.tsx`        | `SiteFooter`       | Closing columns, mark, tagline and legal lines          |
| `ProductHero.tsx`       | `ProductHero`      | Product gallery + lightbox, offer, highlights, specs    |
| `OrderPanel.tsx`        | `OrderPanel`       | Single-piece reservation form with in-place receipt     |

`framer.d.ts` is only a local shim so the repo can typecheck outside Framer.
`preview/` is a local dev harness; neither is needed inside Framer.

---

## Install into Framer

1. In Framer, open **Assets → Code → New Code File**.
2. Create the files one at a time, using these **exact names**:
   - `AurumTheme.ts`
   - `kit.tsx`
   - then any section files you want (`Hero.tsx`, `CollectionGrid.tsx`, …).

   Paste each file's contents into its code file. The relative imports use
   explicit file names (`from './kit.tsx'`, `from './AurumTheme.ts'`), which is
   the convention Framer's code editor expects.
3. Each section file's default export appears in the **Insert** menu as a
   code component. Drag it onto the canvas and size it to the page width.
4. Optional: add the component to a Framer page, set its width to `100%` and
   height to **auto** (the `@framerSupportedLayoutWidth` / `Height` annotations
   already declare this).

The components are self-contained: they inject their own stylesheet once
(`#aurum-framer-kit`), so no global CSS or Tailwind setup is required.

### Fonts

The design uses four families:

| Token     | Family             | Used for                          |
| --------- | ------------------ | --------------------------------- |
| Display   | Cinzel Decorative  | Hero headline, ghost numerals     |
| Serif     | Cormorant Garamond | Names, prices, quotes             |
| Body      | Manrope            | UI and body copy                  |
| Label     | Anton              | Eyebrows, tickers, small labels   |

Add them in **Assets → Fonts**, then pick them in each instance's font controls
(Display / Body / Serif). The CSS keeps `Times New Roman`, `Georgia` and
`Segoe UI` fallbacks so a missing font never breaks layout. The Label font is
fixed in `AurumTheme.ts`; edit `theme.font.label` there to change it everywhere.

### Images

Every photo is a `ControlType.ResponsiveImage`. Leave a slot empty and the
component draws its fallback instead of showing a broken image:

- `Hero` → drawn gold watch
- `ProductHero` gallery / order summary → drawn dial
- Cards → monogram plate

Recommended source sizes: product photographs are portrait **4:5** (the row
cards crop them to a 5:4 window, the grid card uses 1:1, the catalogue card
4:5). Supply roughly 2× the rendered width.

### Links

All link controls are plain strings, passed straight to `href`. Use:

- `#section` for in-page anchors,
- `/collection`, `/watch/...` for Framer page paths,
- `mailto:` / full URLs where needed.

For real Framer navigation, create pages whose paths match those strings, or
point the controls at the page URLs Framer generates.

---

## Shared theme controls

Every component ends its control list with the same block, so any instance can
be restyled without touching code:

| Control      | CSS variable       | Default   |
| ------------ | ------------------ | --------- |
| Accent       | `--aurum-accent`   | `#bfa045` |
| Background   | `--aurum-bg`       | `#080706` |
| Surface      | `--aurum-surface`  | `#0e0c0b` |
| Text         | `--aurum-ink`      | `#f9f6ec` |
| Muted text   | `--aurum-muted`    | `#bcbbb9` |
| Hairline     | `--aurum-line`     | `#28231e` |
| Display font | `--aurum-display`  | Cinzel Decorative |
| Body font    | `--aurum-body`     | Manrope   |
| Serif font   | `--aurum-serif`    | Cormorant Garamond |
| Max width    | `--aurum-max`      | `1488px`  |

Change the defaults once in `AurumTheme.ts` to restyle the whole library;
override them per instance in the panel.

---

## Section props at a glance

Only the headline controls are listed — every component also has the theme
block above.

**Hero** — eyebrow, three headline lines, italic line, body, CTA label/link,
ghost numeral, watch image, starting price + caption, show-watch toggle.

**Ticker** — items (array), loop seconds, show glyph, optional glyph image,
pause on hover.

**CollectionRow** — eyebrow, note, pieces (array), progress bar, arrows. Each
piece: image, brand, name, reference, material, price, was-price, badge, filter
group, link, alt.

**CollectionGrid** — eyebrow, screen-reader title, tabs (array), pieces (array,
same shape as above), closing tile (eyebrow, both title lines, body, meta,
link), card CTA label, show filters.

**Craftsmanship** — title line 1, italic line 2, body (use `{count}` for the
number), count-to value, CTA label/link, show dial.

**TechnicalStats** — eyebrow, screen-reader title, measurements (array: label,
value, prefix, unit, copy, instrument `power | components | water | accuracy`),
show instruments.

**Quote** — quote, attribution, screen-reader title, show glyph.

**SiteHeader** — wordmark, home link, optional logo image, navigation (array;
each item can hold dropdown children), sticky, optional CTA label/link.

**SiteFooter** — wordmark, home link, optional logo, tagline, second line,
columns (array of title + links), legal, credit.

**ProductHero** — breadcrumb (array), current page, brand, name, tagline,
reference, price, was-price, offer label/note/expiry, description, highlights
(array), specifications (array), gallery (array of image/label/alt), primary and
secondary CTAs, small print, accordion titles.

**OrderPanel** — eyebrow, two title lines, intro, piece (image, name, reference,
meta, price), delivery options (array), payment options (array), field toggles,
submit label, summary title/note, concierge copy/email, success copy, continue
CTA, reset label.

---

## Suggested home page composition

```
SiteHeader
Hero
Ticker
CollectionRow
CollectionGrid
Craftsmanship
TechnicalStats
Quote
SiteFooter
```

`ProductHero` and `OrderPanel` are used on their own pages. The order flow
confirms in place and never takes payment online.

---

## Local development

```bash
npm run framer:check     # typecheck the library in isolation
npm run framer:preview   # http://localhost:5174/framer/preview/index.html?section=hero
```

`?section=` accepts `hero`, `ticker`, `row`, `grid`, `craft`, `stats`, `quote`,
`header`, `footer`, `product`, `product-image`, `order` and `home`.

The preview aliases the `framer` module to `preview/framer-stub.ts`. Inside
Framer that alias does not exist and the real runtime is used — do not copy the
stub into Framer.

`preview/shoot.mjs` and `preview/interact.mjs` are Playwright scripts used to
screenshot each section at 1440px and 390px and to exercise the grid filter,
mobile menu and order confirmation. They expect the preview server above to be
running.

---

## Editing rules

- Tokens live in `AurumTheme.ts`; shared CSS lives in `AURUM_CSS` in `kit.tsx`.
  Add a new visual value as a token/variable rather than hardcoding it in a
  section.
- Keep motion on `transform` and `opacity`, and keep the `prefers-reduced-motion`
  guards.
- New sections should import `themeControls`, `themeVars` and `useAurumStyles`
  from `./kit`, and follow the same `@framerSupportedLayoutWidth any` /
  `@framerSupportedLayoutHeight auto` annotations and a single default export.
