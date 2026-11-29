import { describe, expect, it } from 'vitest'
import { LOCALES, copy, pageUrl } from './config/portfolio.config'
import { headHtml } from './head'

const parse = (html: string) => new DOMParser().parseFromString(`<head>${html}</head>`, 'text/html')

describe('headHtml', () => {
  it.each(LOCALES)('%s: title, description and a canonical pointing at itself', (locale) => {
    const doc = parse(headHtml(locale))
    expect(doc.title).toBe(copy[locale].meta.title)
    expect(doc.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
      copy[locale].meta.description
    )
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(pageUrl(locale))
  })

  it.each(LOCALES)('%s: hreflang alternates for every locale plus x-default', (locale) => {
    const links = [...parse(headHtml(locale)).querySelectorAll('link[rel="alternate"]')].map(
      (l) => [l.getAttribute('hreflang'), l.getAttribute('href')]
    )
    expect(links).toEqual([...LOCALES.map((l) => [l, pageUrl(l)]), ['x-default', pageUrl('en')]])
  })

  it.each(LOCALES)('%s: share card uses the locale image and valid JSON-LD', (locale) => {
    const doc = parse(headHtml(locale))
    expect(doc.querySelector('meta[property="og:image"]')?.getAttribute('content')).toContain(
      copy[locale].meta.ogImage
    )
    const ld = JSON.parse(doc.querySelector('script[type="application/ld+json"]')!.textContent!)
    expect(ld).toMatchObject({ '@type': 'Person', url: pageUrl(locale) })
  })
})
