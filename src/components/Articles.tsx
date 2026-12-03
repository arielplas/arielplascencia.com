import type { FC } from 'react'
import { articles } from '../articles'
import { blogPath } from '../articles/slugs'
import type { Copy, Locale } from '../config/portfolio.config'
import { ArticleList } from './ArticleList'
import { ArrowRightIcon } from './Icons'
import { SectionTitle } from './SectionTitle'

/** How many articles the home page shows before the link to the full list. */
const ON_HOME = 3

/** The home page's way into the articles: the first few, then the whole list. */
export const Articles: FC<{ locale: Locale; t: Copy }> = ({ locale, t }) => (
  <section
    id="articles"
    aria-labelledby="articles-title"
    className="mx-auto max-w-[75rem] px-5 pt-28 sm:px-12 sm:pt-32"
  >
    <SectionTitle id="articles-title">{t.blog.title}</SectionTitle>
    <ArticleList articles={articles.slice(0, ON_HOME)} locale={locale} heading="h3" />
    <a
      href={blogPath(locale)}
      className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-premium no-underline hover:text-text"
    >
      {t.blog.all}
      <ArrowRightIcon className="nudge-x size-4" />
    </a>
  </section>
)
