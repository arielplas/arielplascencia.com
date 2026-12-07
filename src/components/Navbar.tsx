import type { FC } from 'react'
import { blogPath } from '../articles/slugs'
import type { Copy } from '../config/portfolio.config'
import { LOCALE_PATH, LOCALES, site } from '../config/portfolio.config'
import { mailtoHref } from '../lib/links'
import type { NotFoundPage, Route } from '../routes'
import { inLocale, routePath } from '../routes'

interface NavbarProps {
  /**
   * The page this header is on: it decides where the section links and the languages point. On
   * the 404 page the languages lead to the two home pages and neither is the current one.
   */
  route: Route | NotFoundPage
  t: Copy
}

const navLink =
  'flex min-h-11 items-center px-3 whitespace-nowrap text-text-dim no-underline transition-colors hover:text-text aria-[current]:text-text'

export const Navbar: FC<NavbarProps> = ({ route, t }) => {
  const { locale } = route
  // The sections live on the home page: from any other page their links lead back to it.
  const home = route.kind === 'home' ? '' : LOCALE_PATH[locale]
  const sections = [
    ['services', t.nav.services],
    ['work', t.nav.work],
    ['process', t.nav.process],
  ] as const

  return (
    <header className="sticky top-0 z-50 border-b border-line-soft bg-bg/95">
      <nav
        aria-label={t.nav.label}
        className="mx-auto flex max-w-[75rem] items-center justify-between gap-5 px-5 py-3 sm:px-12"
      >
        <a
          href={home || '#top'}
          className="flex min-h-11 items-center gap-2.5 font-bold text-text no-underline"
        >
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-md bg-accent text-[0.8125rem] font-extrabold text-bg"
          >
            AP
          </span>
          {/* Shown on phones, where there is no menu, and from lg up. Between the two the four
              menu links need the room (the Spanish ones are the widest). */}
          <span className="max-sm:sr-only md:max-lg:sr-only">{site.name}</span>
        </a>

        <ul className="m-0 hidden list-none gap-1 p-0 text-[0.9375rem] md:flex">
          {sections.map(([id, label]) => (
            <li key={id}>
              <a href={`${home}#${id}`} className={navLink}>
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={blogPath(locale)}
              aria-current={route.kind === 'blog' ? 'page' : undefined}
              className={navLink}
            >
              {t.nav.blog}
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-2">
          <ul
            aria-label={t.nav.language}
            className="m-0 flex list-none p-0 text-[0.8125rem] font-bold"
          >
            {LOCALES.map((l) => {
              const current = route.kind !== 'notFound' && l === locale
              return (
                <li key={l}>
                  <a
                    href={
                      route.kind === 'notFound' ? LOCALE_PATH[l] : routePath(inLocale(route, l))
                    }
                    hrefLang={l}
                    lang={l}
                    aria-current={current ? 'page' : undefined}
                    data-cta={current ? undefined : 'lang_switch'}
                    className={`flex min-h-11 min-w-9 items-center justify-center no-underline ${
                      current ? 'text-premium' : 'text-text-faint hover:text-text'
                    }`}
                  >
                    {l.toUpperCase()}
                  </a>
                </li>
              )
            })}
          </ul>
          <a
            href={mailtoHref(t)}
            data-cta="nav_email"
            className="inline-flex min-h-11 items-center rounded-md bg-cta px-5 text-[0.9375rem] font-bold whitespace-nowrap text-text no-underline transition-colors hover:bg-cta-hover"
          >
            {t.nav.cta}
          </a>
        </div>
      </nav>
    </header>
  )
}
