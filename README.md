# arielplascencia.com

Personal site of Ariel Plascencia, Senior Product Engineer for web, mobile and AI. Live at
[arielplascencia.com](https://arielplascencia.com/) (English) and
[arielplascencia.com/es/](https://arielplascencia.com/es/) (Spanish), with articles at `/blog/`
and `/es/blog/`.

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

`bun run build` builds the browser assets, then prerenders every page (`scripts/prerender.ts`):
the home page, the article list and each article, in English and Spanish (`src/routes.ts` lists
them). Each gets its own title, description, canonical, `hreflang` links, share card and JSON-LD
(`src/head.ts`), and the build writes `dist/sitemap.xml` from the same list. It also writes
`dist/404.html`, which Vercel serves for every unknown path; one file cannot know the visitor's
language, so it shows both, and it is not a route (no sitemap entry, `noindex`). `bun run preview`
serves the result.

`bun run format` runs Prettier.

## Editing content

Everything visible lives in `src/config/portfolio.config.ts` and is typed:

- `site`: facts that read the same in every language (links, email, the brand logos, the work
  list).
- `copy.en` and `copy.es`: every string on the page. A test fails if Spanish is missing a string
  English has, or if any copy still holds a `[placeholder]`.

Brand logos live in `public/brands/`; give each its intrinsic `width` and `height` and a
`displayHeight`. A brand without a logo is set as a text wordmark.

Ariel's photo (the hero's "Open to" card) lives in `public/ariel/`, listed in `site.photo` with
its sizes. The Centavos screens live in `public/work/`, one per language, and their paths, alt
text and caption are in `copy.<locale>.work.centavos.screen`. The Sukuna GG screenshot is in the
same folder at two sizes, listed in `site.sukunaScreen` (the app's UI is English, so one image
serves both languages); its alt and caption are in `copy.<locale>.work.sukuna.screen`.

## Writing an article

Articles live in `src/articles/`, one file per article with its English and Spanish text. Each
answers one question people type into Google, and each language aims at the phrase used in that
language, so titles and slugs are not translations of each other.

1. Add its slugs to `ARTICLE_SLUGS` in `src/articles/slugs.ts`. They are public URLs: don't change
   a published one.
2. Write `src/articles/<name>.tsx`: `title`, `metaTitle` (60 characters at most), `description`
   (158 at most), `tag` and `body` for `en` and `es`. The body is plain JSX (`p`, `h2`, `h3`,
   `ul`, `ol`, `strong`, links) and opens with a `<p className="lede">` that answers the question. After the lede it goes
   straight to an `h2`: each `h2` starts a section that the page lists under "On this page".
   Say only what is true of Ariel's work, and name no prices.
3. Set `service` in the file: the index of the item of `copy.services.items` that answers the
   article's readers (the page shows it mid-way, with a button to write).
4. Put it first in the list in `src/articles/index.ts`.

The list at `/blog/`, the three articles on the home page, the sitemap and the head tags all
follow from that list. Tests check the lengths, that every link leads somewhere, and that both
languages exist. When you revise a published article, set its `updated` date.

## Contact

The page has no form: every call to action is a `mailto:` link or LinkedIn. Clicks on links with a
`data-cta` attribute become Vercel Analytics events (`src/lib/analytics.ts`), which load only on
the production domain.

## SEO assets

Head tags are generated per page by `src/head.ts`, and `sitemap.xml` at build time by
`src/sitemap.ts`. `public/og.png` and `public/og-es.png` (1200×630) and `public/robots.txt` are
static; bump `OG_VERSION` in `src/head.ts` when a share image changes, and `site.updated` in the
config when the home page changes.
