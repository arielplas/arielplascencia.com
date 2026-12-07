import { describe, expect, it } from 'vitest'
import { articles } from './articles'
import { ARTICLE_SLUGS } from './articles/slugs'
import { LOCALES } from './config/portfolio.config'
import { renderPages } from './entry-server'
import { findRoute, routeDate, routePath, routes } from './routes'
import { sitemapXml } from './sitemap'

describe('renderPages', () => {
  const files = renderPages().map((page) => page.file)

  it('writes every page to its own file, the 404 page to dist/404.html', () => {
    expect(files).toContain('dist/404.html')
    expect(files).toContain('dist/index.html')
    expect(files).toHaveLength(routes.length + 1)
    expect(new Set(files).size).toBe(files.length)
  })

  it('keeps the 404 page out of the sitemap', () => {
    expect(sitemapXml()).not.toContain('404')
  })
})

describe('routes', () => {
  it('has a home page, a blog and every article in every language, each at its own path', () => {
    expect(routes).toHaveLength(LOCALES.length * (2 + articles.length))
    const paths = routes.map(routePath)
    expect(new Set(paths).size).toBe(paths.length)
    expect(paths).toContain('/')
    expect(paths).toContain('/es/')
    expect(paths).toContain('/blog/')
    expect(paths).toContain('/es/blog/')
  })

  it('writes paths that are safe in a URL and end in a slash', () => {
    // Lowercase ASCII only: the sitemap and the head tags print them without escaping.
    for (const path of routes.map(routePath)) expect(path).toMatch(/^\/([a-z0-9-]+\/)*$/)
  })

  it('finds a page by its path, with or without the trailing slash', () => {
    for (const route of routes) {
      const path = routePath(route)
      expect(findRoute(path)).toBe(route)
      if (path !== '/') expect(findRoute(path.slice(0, -1))).toBe(route)
    }
    expect(findRoute('/nope/')).toBeUndefined()
  })

  it('has slugs for exactly the articles that exist', () => {
    expect(articles.map((a) => a.id).sort()).toEqual(Object.keys(ARTICLE_SLUGS).sort())
  })
})

describe('sitemapXml', () => {
  const doc = new DOMParser().parseFromString(sitemapXml(), 'application/xml')
  const urls = [...doc.querySelectorAll('url')]

  it('is well-formed and lists every page once', () => {
    expect(doc.querySelector('parsererror')).toBeNull()
    expect(urls.map((u) => u.querySelector('loc')!.textContent)).toEqual(
      routes.map((r) => `https://arielplascencia.com${routePath(r)}`)
    )
  })

  it('gives each page its language versions and the day it last changed', () => {
    urls.forEach((url, i) => {
      // en, es and x-default.
      expect(url.getElementsByTagName('xhtml:link')).toHaveLength(LOCALES.length + 1)
      expect(url.querySelector('lastmod')!.textContent).toBe(routeDate(routes[i]))
      expect(routeDate(routes[i])).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    })
  })
})
