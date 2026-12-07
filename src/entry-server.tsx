import { StrictMode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { NotFound } from './components/NotFound.tsx'
import { headHtml, notFoundHead } from './head.ts'
import { Page } from './Page.tsx'
import { routePath, routes } from './routes.ts'

export { sitemapXml } from './sitemap.ts'

/**
 * Every page as static HTML plus its <head> tags and the file to write it to, for
 * scripts/prerender.ts. The 404 page comes last: it is no route, and the host serves
 * /404.html for every unknown path.
 */
export const renderPages = () => [
  ...routes.map((route) => ({
    file: `dist${routePath(route)}index.html`,
    lang: route.locale,
    head: headHtml(route),
    app: renderToStaticMarkup(
      <StrictMode>
        <Page route={route} />
      </StrictMode>
    ),
  })),
  {
    file: 'dist/404.html',
    lang: 'en',
    head: notFoundHead(),
    app: renderToStaticMarkup(
      <StrictMode>
        <NotFound />
      </StrictMode>
    ),
  },
]
