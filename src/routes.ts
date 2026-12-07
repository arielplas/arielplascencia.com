import { articles } from './articles'
import { articlePath, blogPath } from './articles/slugs'
import type { Article } from './articles/types'
import type { Locale } from './config/portfolio.config'
import { LOCALE_PATH, LOCALES, site } from './config/portfolio.config'

/** A page of the site in one language: the home page, the article list, or one article. */
export type Route =
  | { kind: 'home'; locale: Locale }
  | { kind: 'blog'; locale: Locale }
  | { kind: 'article'; locale: Locale; article: Article }

/**
 * The 404 page. Not a route: it is not in `routes`, so it has no canonical, no hreflang and no
 * sitemap entry. The host serves one file for every unknown path, so it shows both languages;
 * `locale` only picks the chrome around it.
 */
export interface NotFoundPage {
  kind: 'notFound'
  locale: Locale
}

/** Site-relative path of a page; always ends in a slash. */
export const routePath = (route: Route): string => {
  switch (route.kind) {
    case 'home':
      return LOCALE_PATH[route.locale]
    case 'blog':
      return blogPath(route.locale)
    case 'article':
      return articlePath(route.article.id, route.locale)
  }
}

export const routeUrl = (route: Route) => `${site.siteUrl}${routePath(route)}`

/** The same page in another language. */
export const inLocale = (route: Route, locale: Locale): Route => ({ ...route, locale })

const articleDate = (article: Article) => article.updated ?? article.published
const latest = (dates: string[]) => dates.reduce((a, b) => (a > b ? a : b))

/**
 * The day a page last changed (YYYY-MM-DD). The list changes with its newest article, and the
 * home page with the list, because it shows the latest articles.
 */
export const routeDate = (route: Route): string => {
  switch (route.kind) {
    case 'home':
      return latest([site.updated, ...articles.map(articleDate)])
    case 'blog':
      return latest(articles.map(articleDate))
    case 'article':
      return articleDate(route.article)
  }
}

/** Every page of the site; each one's language versions sit next to each other. */
export const routes: Route[] = [
  ...LOCALES.map((locale): Route => ({ kind: 'home', locale })),
  ...LOCALES.map((locale): Route => ({ kind: 'blog', locale })),
  ...articles.flatMap((article) =>
    LOCALES.map((locale): Route => ({ kind: 'article', locale, article }))
  ),
]

/** The page at a URL path, with or without its trailing slash. */
export const findRoute = (pathname: string): Route | undefined => {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`
  return routes.find((route) => routePath(route) === path)
}
