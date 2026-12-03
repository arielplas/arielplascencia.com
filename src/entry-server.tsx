import { StrictMode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { headHtml } from './head.ts'
import { Page } from './Page.tsx'
import { routePath, routes } from './routes.ts'

export { sitemapXml } from './sitemap.ts'

/** Every page as static HTML plus its <head> tags, for scripts/prerender.ts. */
export const renderPages = () =>
  routes.map((route) => ({
    path: routePath(route),
    lang: route.locale,
    head: headHtml(route),
    app: renderToStaticMarkup(
      <StrictMode>
        <Page route={route} />
      </StrictMode>
    ),
  }))
