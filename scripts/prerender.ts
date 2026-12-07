// Writes every page as static HTML: dist/index.html (English home), dist/es/index.html, and
// dist/blog/<slug>/index.html for the articles (src/routes.ts lists them all), plus
// dist/404.html (the host serves it for every unknown path) and dist/sitemap.xml. Each page
// carries the file it goes to (src/entry-server.tsx). The browser gets finished HTML and CSS
// plus a small script (src/enhance.ts); React only runs here, at build time. Runs after the
// client and SSR builds (`bun run build`).
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { pathToFileURL } from 'node:url'

// React picks its production server build from this, and the SSR bundle leaves React external.
process.env.NODE_ENV = 'production'

const ROOT = '<div id="root"></div>'
const HEAD = '<!--app-head-->'
const LANG = '<html lang="en">'

interface Page {
  file: string
  lang: string
  head: string
  app: string
}

const { renderPages, sitemapXml } = await import(pathToFileURL('dist-ssr/entry-server.js').href)
const template = await readFile('dist/index.html', 'utf8')
for (const marker of [ROOT, HEAD, LANG]) {
  if (!template.includes(marker))
    throw new Error(`prerender: ${marker} not found in dist/index.html`)
}

for (const { file, lang, head, app } of renderPages() as Page[]) {
  // Replacer functions, so `$&` and friends in the page text are not treated as patterns.
  const html = template
    .replace(LANG, () => `<html lang="${lang}">`)
    .replace(HEAD, () => head)
    .replace(ROOT, () => `<div id="root">${app}</div>`)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
  console.log(`prerender: ${file} (${(html.length / 1024).toFixed(1)} kB)`)
}
await writeFile('dist/sitemap.xml', sitemapXml() as string)
console.log('prerender: dist/sitemap.xml')
await rm('dist-ssr', { recursive: true, force: true })
