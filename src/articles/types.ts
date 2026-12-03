import type { ReactNode } from 'react'
import type { Locale } from '../config/portfolio.config'
import type { ArticleId } from './slugs'

/** One article in one language. */
export interface ArticleText {
  /** The page's h1, and the article's name in lists. */
  title: string
  /** The <title> tag: the search phrase first, 60 characters at most (a test checks). */
  metaTitle: string
  /** Meta description and the blurb in lists: 158 characters at most (a test checks). */
  description: string
  /** Who it is for, shown as the small tag. */
  tag: string
  /**
   * The text under the h1, as the children of the `.article-body` block (src/index.css): p, h2,
   * h3, ul, ol, strong and links. No h1. Open with a `<p className="lede">` that answers the
   * question in two or three sentences. After the lede the body goes straight to an `h2`, and
   * each `h2` starts a section that the page lists under "On this page".
   */
  body: ReactNode
}

export interface Article {
  id: ArticleId
  /** Which of `copy.services.items` the page offers mid-way: the problem its readers have. */
  service: number
  /** YYYY-MM-DD. */
  published: string
  /** YYYY-MM-DD, when the text was revised after publishing. */
  updated?: string
  text: Record<Locale, ArticleText>
}
