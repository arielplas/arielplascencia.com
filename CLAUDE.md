# arielplascencia.com

Personal site, English at `/` and Spanish at `/es/`, with articles under `/blog/` and
`/es/blog/`. React 19 + Vite 5 + Tailwind v4 +
TypeScript, rendered to static HTML at build time; the palette comes from `@sukunagg/ui`'s
`tokens.css` (the owner's own library). Deploys to Vercel from `main`.

## Toolchain

- Bun only. `bun install`, `bun run dev` (port 5199), `bun run lint`, `bun run typecheck`,
  `bun run test`, `bun run build`, `bun run format`.
- Run `bun run lint && bun run typecheck && bun run test && bun run build` before committing.
  CI runs the same four steps.

## Conventions

- Content lives in `src/config/portfolio.config.ts` (typed): shared facts in `site`, every
  visible string in `copy.en` and `copy.es`. Edit copy there, not in components, and add every
  new string to both languages (a test checks they match).
- Articles live in `src/articles/`, one file per article holding both languages; the README's
  "Writing an article" has the steps. `src/routes.ts` lists every page, and the prerender, the
  head tags (`src/head.ts`) and the sitemap all come from it. Published slugs are public URLs:
  don't change them. Articles state only facts that are true of Ariel's work and name no prices.
- A page that is not the home page uses `Layout` and ends with `Contact`. Its h1 and first
  paragraph never animate, like the hero's.
- The page must keep 100 in all four Lighthouse categories, mobile and desktop. Measure with
  `npx lighthouse@13.5.0 <url>` against `bun run preview` before and after visual changes.
- No React in the browser. `bun run build` prerenders each locale (`scripts/prerender.ts`) and
  the client entry (`src/main.ts`) only runs `src/enhance.ts`. React renders in the browser on
  the dev server only (`src/dev.tsx`, behind `import.meta.env.DEV`). Interactivity goes in
  `enhance.ts` as small vanilla code, and the page must work without it.
- Theme tokens: import `@sukunagg/ui/tokens.css` only. `theme.css` pulls in the library's
  VideoPlayer stylesheet, and `@sukunagg/fx` and the library's looping animations cost the
  performance score.
- Every animation sits inside `@media (prefers-reduced-motion: no-preference)` in
  `src/index.css` and moves only `transform` and `opacity`. The hero title and paragraph never
  animate: one of them is the largest paint.
- Sizes are in rem (Tailwind's scale, or `[…rem]` arbitrary values), never px, except radii and
  border widths: `src/index.css` raises the root font size to 112.5% from 1800px wide, which
  scales the whole page for 1920×1080 screens. Check 1920×1080, 1536×864, 1440×900 and 390
  wide after layout changes.
- Sections use `overflow-clip`, not `overflow-hidden`, when they need clipping (hidden creates a
  scroll container that `scrollIntoView` can shift sideways).
- Navigation uses real anchors, never `<button onClick={location.href = …}>`. Contact is
  `mailto:` and LinkedIn only; there is no form or backend.
- Prettier settings are in `.prettierrc`; keep the no-semicolon, single-quote style.
