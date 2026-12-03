import type { FC } from 'react'
import type { Locale } from './config/portfolio.config'
import { copy } from './config/portfolio.config'
import { Layout } from './components/Layout'
import { Hero } from './components/Hero'
import { Brands } from './components/Brands'
import { Services } from './components/Services'
import { Work } from './components/Work'
import { Process } from './components/Process'
import { Articles } from './components/Articles'
import { Contact } from './components/Contact'

/** The home page in one language. Rendered to static HTML at build time; see main.ts. */
const App: FC<{ locale: Locale }> = ({ locale }) => {
  const t = copy[locale]
  return (
    <Layout route={{ kind: 'home', locale }}>
      <Hero t={t} />
      <Brands t={t} />
      <Services t={t} />
      <Work t={t} />
      <Process t={t} />
      <Articles locale={locale} t={t} />
      <Contact t={t} />
    </Layout>
  )
}

export default App
