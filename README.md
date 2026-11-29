# arielplascencia.com

Personal site of Ariel Plascencia, Senior Product Engineer for web, mobile and AI. Live at
[arielplascencia.com](https://arielplascencia.com/) (English) and
[arielplascencia.com/es/](https://arielplascencia.com/es/) (Spanish).

## Stack

- React 19 and TypeScript to write the page, Vite 5 to build it
- Tailwind CSS v4 through `@tailwindcss/vite`, with the crimson and champagne palette from
  [`@sukunagg/ui`](https://www.npmjs.com/package/@sukunagg/ui)'s `tokens.css`
- Archivo (variable weight) from Fontsource
- Vercel for hosting and analytics

The browser gets static HTML and CSS plus a ~2 kB script (`src/enhance.ts`): scroll reveals, the
chat playback, the card spotlight and analytics. React runs only at build time and on the dev
server. That is what keeps every Lighthouse category at 100.

## Develop

Bun only.

```bash
bun install
bun run dev          # http://localhost:5173 (or --port 5199 in .claude/launch.json); /es/ for Spanish
```

Checks, which CI also runs on every push and PR:

```bash
bun run lint
bun run typecheck
bun run test
bun run build
```

`bun run build` builds the browser assets, then prerenders every locale (`scripts/prerender.ts`)
into `dist/index.html` and `dist/es/index.html`, each with its own title, description, canonical,
`hreflang` links, share card and JSON-LD (`src/head.ts`). `bun run preview` serves the result.

`bun run format` runs Prettier.

## Editing content

Everything visible lives in `src/config/portfolio.config.ts` and is typed:

- `site`: facts that read the same in every language (links, email, the brand logos, the work
  list).
- `copy.en` and `copy.es`: every string on the page. A test fails if Spanish is missing a string
  English has, or if any copy still holds a `[placeholder]`.

Brand logos live in `public/brands/`; give each its intrinsic `width` and `height` and a
`displayHeight`. A brand without a logo is set as a text wordmark.

## Contact

The page has no form: every call to action is a `mailto:` link or LinkedIn. Clicks on links with a
`data-cta` attribute become Vercel Analytics events (`src/lib/analytics.ts`), which load only on
the production domain.

## SEO assets

Head tags are generated per locale by `src/head.ts`. `public/og.png` and `public/og-es.png`
(1200×630), `public/robots.txt` and `public/sitemap.xml` are static; bump `OG_VERSION` in
`src/head.ts` when a share image changes.
