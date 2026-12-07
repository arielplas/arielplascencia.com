import type { FC } from 'react'
import { blogPath } from '../articles/slugs'
import { LOCALES, LOCALE_PATH, copy } from '../config/portfolio.config'
import { Astronaut } from './Astronaut'
import { Contact } from './Contact'
import { ArrowRightIcon } from './Icons'
import { Layout } from './Layout'

/**
 * The 404 page, served as /404.html for every unknown path. It cannot know the visitor's
 * language, so each language gets a tile. Every link is root-absolute: the page is shown at
 * whatever URL was mistyped.
 */
export const NotFound: FC = () => (
  <Layout route={{ kind: 'notFound', locale: 'en' }}>
    <section
      aria-labelledby="not-found-title"
      className="mx-auto max-w-[75rem] px-5 pt-8 sm:px-12 sm:pt-10"
    >
      {/* The row carries the title's size, so the drawing is sized in em of it and stays tied to
          the dot at the bottom left when a narrow screen squeezes it. */}
      <div className="mb-12 flex items-end text-[clamp(3.5rem,9vw,7.75rem)]">
        {/* Never animated: the title is this page's largest paint. */}
        <h1
          id="not-found-title"
          className="m-0 shrink-0 leading-[0.92] font-extrabold tracking-[-0.045em]"
        >
          404<span className="text-accent">.</span>
        </h1>
        <Astronaut className="h-[1.9em] w-[4em] min-w-0 shrink overflow-visible" />
      </div>
      {/* The 2px gaps over a line-coloured ground draw the grid's hairlines. */}
      <div className="grid gap-0.5 overflow-clip rounded-xl border border-line-soft bg-line-soft md:grid-cols-2">
        {LOCALES.map((locale) => {
          const t = copy[locale].notFound
          return (
            <div
              key={locale}
              lang={locale}
              className="spotlight flex flex-col gap-3 bg-tile p-8 sm:p-10"
            >
              <span className="label-caps text-premium">{t.label}</span>
              <h2 className="m-0 text-[1.75rem] leading-tight font-extrabold tracking-[-0.025em]">
                {t.title}
              </h2>
              <p className="m-0 text-text-dim">{t.body}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-6">
                <a
                  href={LOCALE_PATH[locale]}
                  hrefLang={locale}
                  className="inline-flex min-h-[3.375rem] items-center rounded-md bg-cta px-6 font-bold text-text no-underline transition-colors hover:bg-cta-hover"
                >
                  {t.home}
                </a>
                <a
                  href={blogPath(locale)}
                  hrefLang={locale}
                  className="inline-flex min-h-11 items-center gap-2 font-bold text-premium no-underline hover:text-text"
                >
                  {t.blog}
                  <ArrowRightIcon className="nudge-x size-4" />
                </a>
              </div>
            </div>
          )
        })}
      </div>
    </section>
    <Contact t={copy.en} />
  </Layout>
)
