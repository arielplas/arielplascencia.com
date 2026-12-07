import type { FC, ReactNode } from 'react'
import { copy } from '../config/portfolio.config'
import type { NotFoundPage, Route } from '../routes'
import { EmailToast } from './EmailToast'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

/** What every page shares: skip link, header, the main landmark, footer and the email notice. */
export const Layout: FC<{ route: Route | NotFoundPage; children: ReactNode }> = ({
  route,
  children,
}) => {
  const t = copy[route.locale]
  return (
    <div id="top" className="min-h-screen bg-bg text-text antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-surface-2 focus:px-4 focus:py-2 focus:text-text"
      >
        {t.skipLink}
      </a>
      <Navbar route={route} t={t} />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        {children}
      </main>
      <Footer locale={route.locale} t={t} />
      <EmailToast t={t} />
    </div>
  )
}
