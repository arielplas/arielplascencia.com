import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { pageMeta } from './head'
import { Page } from './Page'
import type { Route } from './routes'
import { findRoute } from './routes'

/** Dev server only: render the page in the browser, since there is no prerendered HTML. */
export const mount = () => {
  // An unknown path shows the English home page; in production it is the host's 404.
  const route: Route = findRoute(location.pathname) ?? { kind: 'home', locale: 'en' }
  document.documentElement.lang = route.locale
  document.title = pageMeta(route).title
  const root = createRoot(document.getElementById('root')!)
  // Synchronous, so enhance() runs against the rendered page.
  flushSync(() =>
    root.render(
      <StrictMode>
        <Page route={route} />
      </StrictMode>
    )
  )
}
