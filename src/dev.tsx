import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import App from './App'
import type { Locale } from './config/portfolio.config'
import { copy } from './config/portfolio.config'

/** Dev server only: render the page in the browser, since there is no prerendered HTML. */
export const mount = () => {
  const locale: Locale = location.pathname.startsWith('/es') ? 'es' : 'en'
  document.documentElement.lang = locale
  document.title = copy[locale].meta.title
  const root = createRoot(document.getElementById('root')!)
  // Synchronous, so enhance() runs against the rendered page.
  flushSync(() =>
    root.render(
      <StrictMode>
        <App locale={locale} />
      </StrictMode>
    )
  )
}
