import type { FC } from 'react'
import { articlePath } from '../articles/slugs'
import type { Article } from '../articles/types'
import type { Locale } from '../config/portfolio.config'
import { ArrowRightIcon } from './Icons'

interface ArticleListProps {
  articles: Article[]
  locale: Locale
  /** Heading level of each title: one below the heading the list sits under. */
  heading: 'h2' | 'h3'
  /** Show each article's description under its title. */
  descriptions?: boolean
}

/** Articles as ruled rows: tag, title and an arrow. The whole row is the link. */
export const ArticleList: FC<ArticleListProps> = ({
  articles,
  locale,
  heading: Heading,
  descriptions = false,
}) => (
  <ul className="m-0 list-none border-t border-line p-0">
    {articles.map((article) => {
      const text = article.text[locale]
      return (
        <li
          key={article.id}
          data-reveal
          className="group relative flex items-center justify-between gap-6 border-b border-line py-7"
        >
          <div className="flex max-w-[52rem] flex-col gap-2">
            <p className="label-caps m-0 text-premium">{text.tag}</p>
            <Heading className="m-0 text-[1.625rem] leading-tight font-extrabold tracking-[-0.025em]">
              {/* The ::after stretches the link over the row, so the tag and arrow click too. */}
              <a
                href={articlePath(article.id, locale)}
                className="text-text no-underline transition-colors group-hover:text-accent after:absolute after:inset-0"
              >
                {text.title}
              </a>
            </Heading>
            {descriptions && <p className="m-0 text-text-dim">{text.description}</p>}
          </div>
          <ArrowRightIcon className="nudge-x size-6 shrink-0 text-accent" />
        </li>
      )
    })}
  </ul>
)
