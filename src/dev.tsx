import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { NotFound } from './components/NotFound'
import { notFoundTitle, pageMeta } from './head'
import { Page } from './Page'
import { findRoute } from './routes'

/** Dev server only: render the page in the browser, since there is no prerendered HTML. */
export const mount = () => {
  // An unknown path shows the 404 page, as the host does in production.
  const route = findRoute(location.pathname)
  document.documentElement.lang = route?.locale ?? 'en'
  document.title = route ? pageMeta(route).title : notFoundTitle()
  const root = createRoot(document.getElementById('root')!)
  // Synchronous, so enhance() runs against the rendered page.
  flushSync(() =>
    root.render(<StrictMode>{route ? <Page route={route} /> : <NotFound />}</StrictMode>)
  )
}
