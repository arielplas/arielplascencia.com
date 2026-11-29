import type { FC } from 'react'
import type { Copy, Locale } from '../config/portfolio.config'
import { LOCALE_PATH, LOCALES, site } from '../config/portfolio.config'
import { mailtoHref } from '../lib/links'

interface NavbarProps {
  locale: Locale
  t: Copy
}

export const Navbar: FC<NavbarProps> = ({ locale, t }) => {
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
          href="#top"
          className="flex min-h-11 items-center gap-2.5 font-bold text-text no-underline"
        >
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-md bg-accent text-[0.8125rem] font-extrabold text-bg"
          >
            AP
          </span>
          <span className="max-sm:sr-only">{site.name}</span>
        </a>

        <ul className="m-0 hidden list-none gap-1 p-0 text-[0.9375rem] md:flex">
          {sections.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="flex min-h-11 items-center px-3 text-text-dim no-underline transition-colors hover:text-text"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ul
            aria-label={t.nav.language}
            className="m-0 flex list-none p-0 text-[0.8125rem] font-bold"
          >
            {LOCALES.map((l) => (
              <li key={l}>
                <a
                  href={LOCALE_PATH[l]}
                  hrefLang={l}
                  lang={l}
                  aria-current={l === locale ? 'page' : undefined}
                  data-cta={l === locale ? undefined : 'lang_switch'}
                  className={`flex min-h-11 min-w-9 items-center justify-center no-underline ${
                    l === locale ? 'text-premium' : 'text-text-faint hover:text-text'
                  }`}
                >
                  {l.toUpperCase()}
                </a>
              </li>
            ))}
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
