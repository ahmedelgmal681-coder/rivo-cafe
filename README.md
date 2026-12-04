# RIVO — web

The RIVO Specialty Coffee website: one flagged branch of the brand's identity,
rebuilt for the browser. Navy, cream enamel and the magenta sticker, Archivo
Expanded display type, Syncopate labels, and a working storefront around the
brand's own imagery.

Live sections: pendulum hero → marquee → the DNA → menu (with bag) → brew bar
→ "one more sip" band → the grid → branches → footer.

Two switches in the bar (and in the hero and mobile sheet): **light/dark** and
**English/العربية** with a full RTL layout.

---

## Run it

```bash
npm install
npm run dev         # http://localhost:3000
npm run build       # OpenNext build -> .open-next/worker.js (what Workers runs)
npm run preview     # the real worker in workerd on http://localhost:8787
npm run build:next && npm start   # plain Next server, no Cloudflare involved
```

Stack: Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 ·
shadcn project structure (`components.json`, `@/components/ui`, `@/lib/utils`).

## Brand kit

| token | light | dark | where |
| --- | --- | --- | --- |
| `night` | `#06184a` | `#030b26` | always-dark editorial sections |
| `deep` | `#030b26` | `#01050f` | page ground, overlays |
| `paper` | `#efeadf` | `#0a1b45` | paper sections (flip with the theme) |
| `paper-2` | `#e2dccb` | `#071533` | alternate paper section |
| `ink` | `#06184a` | `#ece7db` | text on paper |
| `chalk` | `#efeadf` | `#efeadf` | text on night |
| `solid` | `#06184a` | `#efeadf` | primary pill on paper (inverts) |
| `magenta` | `#c2077e` | `#c2077e` | stickers, badges, small accents |

Roles, not colours: sections ask for `bg-paper text-ink` or `bg-night
text-chalk`, and the concrete hex lives in two places — `@theme` for light and
`[data-theme="dark"]` for dark — so the theme switch is a single attribute on
`<html>`.

Type: **Archivo Variable** (`wdth` 125 / `wght` 800) for display, **Syncopate**
for the wordmark and cup-style labels, **Space Grotesk Variable** for body.
Arabic swaps to **Alexandria** for display and **Readex Pro** for text (tracking
is collapsed in Arabic because positive letter-spacing breaks the joins). All
self-hosted through `@fontsource` so the site does not depend on Google Fonts.

Copy in the site is the brand's own voice: *Your coffee, your DNA · Rivofy your
mind · Taste boldness. Live limitless. · New wave, RIVOFIED.*

## Theme & language

- `components/site/settings.tsx` holds one provider for both: locale + theme,
  persisted in `localStorage` (`rivo.locale`, `rivo.theme`), applied to
  `<html lang dir data-theme>`.
- A tiny pre-paint script (`BOOT_SCRIPT` in the same file, injected in
  `app/layout.tsx`) applies the stored theme and language before first paint.
  Dark mode defaults to the OS preference; Arabic hides the first frame until
  React mounts so the page never flashes English.
- **Every string lives in `lib/i18n.ts`** (`en` and `ar` are typed against the
  same `Dict`), and **every price/id/link lives in `lib/content.ts`**. Adding a
  language is one more object in `DICTS`.
- The pendulum hero takes `arabic` + `lineRatio` so the fitted headline uses
  Arabic leading; its bar/sheet get the same toggles through a `tools` prop.

## What is where

```
app/
  layout.tsx               fonts, metadata, skip link
  page.tsx                 section composition (server component)
  globals.css              design tokens, display type, marquee, grain
components/
  ui/pendulum-wipe-hero.tsx    the hero (see below)
  ui/pendulum-wipe-hero.demo.tsx
  ui/icons.tsx                 brand marks lucide no longer ships
  site/hero-mount.tsx          hero + bag/search wiring
  site/chrome.tsx              sticky nav, mobile sheet, bag drawer, search
  site/bag-provider.tsx        bag state (client)
  site/manifesto.tsx           "the DNA"
  site/menu-section.tsx        menu tabs + add to bag + toast
  site/brew-bar.tsx            V6O / origins
  site/statement.tsx           full-bleed "one more sip into the future"
  site/lookbook.tsx            @rivo_coffee grid
  site/branches.tsx            three doors + delivery panel
  site/footer.tsx, newsletter.tsx
  site/settings.tsx            theme + locale provider, toggles, boot script
lib/i18n.ts                every string, en + ar
lib/content.ts             prices, ids, links, images — structural data
lib/utils.ts               cn()
public/img/*.webp          resized Instagram assets
public/brand/*             logo mark, charm, icons, OG card
assets/source/*.jpg        original uploads
scripts/prep-images.py     regenerates everything in public/ from the sources
```

To change prices, drinks, branch addresses or the Talabat link, edit
`lib/content.ts`; to change wording in either language, edit `lib/i18n.ts` — no
component changes needed.

### Placeholders worth replacing

- **Branch 03** is styled as *"The Next Door — opening 2K27"*; swap in the real
  address when it is public.
- **Branch 02 "Glory"** carries the area name from the delivery listing; check
  the exact street.
- `SITE.talabat` points at the El-Teraa Talabat listing, `SITE.phone` at the
  bar's published number, and `metadataBase` at `rivo.coffee`.
- The Arabic version is client-switched; if you need Arabic HTML for SEO, add
  `/ar` routing on top of the same `DICTS`.
- The newsletter form is front-end only — wire `components/site/newsletter.tsx`
  to your provider.

## Images

`python3 scripts/prep-images.py` (Pillow + numpy) reads `assets/source/*.jpg`
and writes:

- `public/img/*.webp` — resized to web widths, plus 40px blur placeholders,
- `public/brand/logo-mark.png` — the YR monogram rebuilt clean on a navy disc,
- `public/brand/charm.png` — the chrome-bail medallion the hero swings,
- `public/brand/app-icon.png`, `public/brand/og.jpg`.

## The pendulum hero

`components/ui/pendulum-wipe-hero.tsx` is the supplied `PendulumWipeHero`,
adapted to the brand rather than rewritten:

- **Faces** are navy (the question: *"THIRD CUP?"*) and cream (the answer:
  *"NEW WAVE, RIVOFIED."*), so the wipe reads as ink against paper.
- **Charm** is the brand medallion (`/brand/charm.png`) on a chrome bail — drag
  it, fling it, tap it for a tug, brush the cord, or focus it and use the arrow
  keys. The cord is also the wipe edge.
- **Physics is untouched**: the damped double pendulum at fixed 240 Hz steps and
  the idle energy pump that keeps the swing wide enough to clear the headline.
- **Type** now comes from the site's own fonts. Because Archivo sits on a
  variable width axis that canvas `measureText` will not apply, the headline
  fitter measures a hidden DOM probe instead of a canvas context, so each line
  still fills the frame exactly.
- **New props** used by the site: `logo`, `meta`. Everything else matches the
  original API (`questions`, `answers`, `tagline`, `ctaLabel`, `bagCount`,
  `onBag`, `onSearch`, `charm`, `autoplay`).

Copy changes only need a new string — `\n` is the line break, and each string
is re-measured and swapped while its face is hidden, so the text never pops.

### shadcn notes

The project already has the structure the component expects: `components.json`
(new-york, RSC, `@/components/ui`), `@/lib/utils` with `cn`, Tailwind 4 wired
through `postcss.config.mjs`, TypeScript strict. There was no `/components/ui`
folder before this build — it was created because shadcn resolves every
registry item there, and `components.json` hard-codes that alias; keeping the
folder is what makes `npx shadcn@latest add button` land in the right place.

## Deploying (Cloudflare Workers)

The site is served by the `rivo-cafe` Worker through
[OpenNext](https://opennext.js.org/cloudflare). Every route is prerendered, so
the worker mostly hands requests to Workers Static Assets.

| piece | value |
| --- | --- |
| `wrangler.jsonc` | worker `rivo-cafe`, entry `.open-next/worker.js`, assets `.open-next/assets` → `ASSETS`, flags `nodejs_compat` + `global_fetch_strictly_public` |
| `open-next.config.ts` | default Cloudflare config; `buildCommand` pinned to `npx next build` so the two build commands cannot recurse |
| `npm run build` | `opennextjs-cloudflare build` — produces the deployable worker |
| `npm run deploy` | builds, then `wrangler deploy` (needs `wrangler login` or `CLOUDFLARE_API_TOKEN`) |
| `.nvmrc` | `22` |

Workers Builds settings for the `rivo-cafe` project must be:

- **Root directory** `/`
- **Build command** `npm run build` (or `npx opennextjs-cloudflare build`)
- **Deploy command** `npx wrangler deploy`
- **Node version** 22 (`.nvmrc` already pins it)

A plain `next build` is *not* deployable as a worker — if the build command is
still Next-specific in the dashboard, the deploy step fails with a missing
`.open-next/worker.js`.
