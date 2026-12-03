import { LOCALES } from './config/portfolio.config'
import { inLocale, routeDate, routes, routeUrl } from './routes'

/**
 * sitemap.xml for every page, each with its language versions. Written at build time by
 * scripts/prerender.ts, so a new article is listed without anyone editing a file.
 */
export const sitemapXml = (): string => {
  const urls = routes.map((route) =>
    [
      '  <url>',
      `    <loc>${routeUrl(route)}</loc>`,
      ...LOCALES.map(
        (l) =>
          `    <xhtml:link rel="alternate" hreflang="${l}" href="${routeUrl(inLocale(route, l))}" />`
      ),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${routeUrl(inLocale(route, 'en'))}" />`,
      `    <lastmod>${routeDate(route)}</lastmod>`,
      '  </url>',
    ].join('\n')
  )
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}
