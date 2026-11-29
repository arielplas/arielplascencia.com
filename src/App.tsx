import type { FC } from 'react'
import type { Locale } from './config/portfolio.config'
import { copy } from './config/portfolio.config'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Brands } from './components/Brands'
import { Services } from './components/Services'
import { Work } from './components/Work'
import { Process } from './components/Process'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { EmailToast } from './components/EmailToast'

/** The whole page in one language. Rendered to static HTML at build time; see main.ts. */
const App: FC<{ locale: Locale }> = ({ locale }) => {
  const t = copy[locale]
  return (
    <div id="top" className="min-h-screen bg-bg text-text antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-surface-2 focus:px-4 focus:py-2 focus:text-text"
      >
        {t.skipLink}
      </a>
      <Navbar locale={locale} t={t} />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero t={t} />
        <Brands t={t} />
        <Services t={t} />
        <Work t={t} />
        <Process t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
      <EmailToast t={t} />
    </div>
  )
}

export default App
