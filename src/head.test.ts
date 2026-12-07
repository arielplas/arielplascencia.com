import { describe, expect, it } from 'vitest'
import { LOCALES, copy, pageUrl, site } from './config/portfolio.config'
import { headHtml, notFoundHead, pageMeta } from './head'
import type { Route } from './routes'
import { inLocale, routePath, routes, routeUrl } from './routes'

const parse = (html: string) => new DOMParser().parseFromString(`<head>${html}</head>`, 'text/html')
const home = (locale: (typeof LOCALES)[number]): Route => ({ kind: 'home', locale })
const jsonLd = (route: Route) => {
  const doc = parse(headHtml(route))
  const ld = JSON.parse(doc.querySelector('script[type="application/ld+json"]')!.textContent!)
  return ld['@graph'] as ({ '@type': string; '@id'?: string } & Record<string, unknown>)[]
}

/** Every page, named by its path for the test titles. */
const pages = routes.map((route) => [routePath(route), route] as const)

describe('headHtml', () => {
  it.each(LOCALES)('%s home: title and description from the copy', (locale) => {
    const doc = parse(headHtml(home(locale)))
    expect(doc.title).toBe(copy[locale].meta.title)
    expect(doc.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
      copy[locale].meta.description
    )
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(pageUrl(locale))
  })

  it.each(pages)('%s: a canonical pointing at itself', (_, route) => {
    const doc = parse(headHtml(route))
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(routeUrl(route))
    expect(doc.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(
      routeUrl(route)
    )
  })

  it.each(pages)('%s: hreflang alternates for every locale plus x-default', (_, route) => {
    const links = [...parse(headHtml(route)).querySelectorAll('link[rel="alternate"]')].map((l) => [
      l.getAttribute('hreflang'),
      l.getAttribute('href'),
    ])
    expect(links).toEqual([
      ...LOCALES.map((l) => [l, routeUrl(inLocale(route, l))]),
      ['x-default', routeUrl(inLocale(route, 'en'))],
    ])
  })

  it.each(pages)('%s: title and description fit in a Google result', (_, route) => {
    // Google shows about 60 characters of a title and 155–160 of a description.
    const { title, description } = pageMeta(route)
    expect(title.length, title).toBeLessThanOrEqual(60)
    expect(description.length, description).toBeLessThanOrEqual(158)
    expect(description.length, description).toBeGreaterThanOrEqual(70)
  })

  it('gives every page its own title and description', () => {
    const metas = routes.map(pageMeta)
    expect(new Set(metas.map((m) => m.title)).size).toBe(routes.length)
    expect(new Set(metas.map((m) => m.description)).size).toBe(routes.length)
  })

  it.each(pages)('%s: share card uses the locale image', (_, route) => {
    const doc = parse(headHtml(route))
    expect(doc.querySelector('meta[property="og:image"]')?.getAttribute('content')).toContain(
      copy[route.locale].meta.ogImage
    )
  })

  it.each(LOCALES)(
    '%s home: JSON-LD links the site, this profile page and the person',
    (locale) => {
      const byType = Object.fromEntries(jsonLd(home(locale)).map((n) => [n['@type'], n]))
      expect(Object.keys(byType)).toEqual(['WebSite', 'ProfilePage', 'Person'])
      expect(byType.ProfilePage).toMatchObject({
        url: pageUrl(locale),
        inLanguage: locale,
        mainEntity: { '@id': byType.Person['@id'] },
        isPartOf: { '@id': byType.WebSite['@id'] },
      })
      // The same person and site on every language version.
      expect(byType.Person['@id']).toBe(`${pageUrl('en')}#person`)
    }
  )

  it.each(LOCALES)('%s blog: JSON-LD lists every article of that language', (locale) => {
    const graph = jsonLd({ kind: 'blog', locale })
    const blog = graph.find((n) => n['@type'] === 'Blog')!
    const posts = routes
      .filter((r) => r.kind === 'article' && r.locale === locale)
      .map((r) => ({ '@id': `${routeUrl(r)}#article` }))
    expect(posts.length).toBeGreaterThan(0)
    expect(blog.blogPost).toEqual(posts)
  })

  it.each(pages.filter(([, r]) => r.kind === 'article'))(
    '%s: an article with its dates, author and breadcrumbs',
    (_, route) => {
      if (route.kind !== 'article') throw new Error('not an article')
      const doc = parse(headHtml(route))
      expect(doc.querySelector('meta[property="og:type"]')?.getAttribute('content')).toBe('article')
      expect(
        doc.querySelector('meta[property="article:published_time"]')?.getAttribute('content')
      ).toBe(route.article.published)

      const byType = Object.fromEntries(jsonLd(route).map((n) => [n['@type'], n]))
      expect(Object.keys(byType)).toEqual(['WebSite', 'BlogPosting', 'BreadcrumbList', 'Person'])
      expect(byType.BlogPosting).toMatchObject({
        headline: route.article.text[route.locale].title,
        inLanguage: route.locale,
        datePublished: route.article.published,
        author: { '@id': byType.Person['@id'] },
        // The id the blog page's own JSON-LD uses for this language's blog.
        isPartOf: { '@id': `${routeUrl({ kind: 'blog', locale: route.locale })}#blog` },
      })
      const trail = (byType.BreadcrumbList.itemListElement as { item: string }[]).map((c) => c.item)
      expect(trail).toEqual([
        pageUrl(route.locale),
        routeUrl({ kind: 'blog', locale: route.locale }),
        routeUrl(route),
      ])
    }
  )

  it('keeps the 404 page out of search: noindex, a short title, nothing that names a URL', () => {
    const doc = parse(notFoundHead())
    expect(doc.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex')
    expect(doc.title).toBe(`404 · ${copy.en.notFound.metaTitle} · ${copy.es.notFound.metaTitle}`)
    expect(doc.title.length).toBeLessThanOrEqual(60)
    expect(doc.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
      `${copy.en.notFound.title} ${copy.es.notFound.title}`
    )
    expect(doc.querySelector('link[rel="canonical"], link[rel="alternate"]')).toBeNull()
    expect(doc.querySelector('script[type="application/ld+json"]')).toBeNull()
    expect(doc.querySelector('meta[property^="og:"]')).toBeNull()
  })

  it('adds the Search Console tag only when a token is configured', () => {
    const tag = parse(headHtml(home('en'))).querySelector('meta[name="google-site-verification"]')
    if (site.googleSiteVerification)
      expect(tag?.getAttribute('content')).toBe(site.googleSiteVerification)
    else expect(tag).toBeNull()
  })
})
