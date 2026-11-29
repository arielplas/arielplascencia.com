import { StrictMode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import App from './App.tsx'
import { LOCALE_PATH, LOCALES } from './config/portfolio.config'
import { headHtml } from './head.ts'

/** Every locale's page as static HTML plus its <head> tags, for scripts/prerender.ts. */
export const renderPages = () =>
  LOCALES.map((locale) => ({
    path: LOCALE_PATH[locale],
    lang: locale,
    head: headHtml(locale),
    app: renderToStaticMarkup(
      <StrictMode>
        <App locale={locale} />
      </StrictMode>
    ),
  }))
