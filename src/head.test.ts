import { describe, expect, it } from 'vitest'
import { LOCALES, copy, pageUrl, site } from './config/portfolio.config'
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

  it.each(LOCALES)('%s: title and description fit in a Google result', (locale) => {
    // Google shows about 60 characters of a title and 155–160 of a description.
    expect(copy[locale].meta.title.length).toBeLessThanOrEqual(60)
    expect(copy[locale].meta.description.length).toBeLessThanOrEqual(158)
  })

  it.each(LOCALES)('%s: share card uses the locale image', (locale) => {
    const doc = parse(headHtml(locale))
    expect(doc.querySelector('meta[property="og:image"]')?.getAttribute('content')).toContain(
      copy[locale].meta.ogImage
    )
  })

  it.each(LOCALES)('%s: JSON-LD links the site, this profile page and the person', (locale) => {
    const doc = parse(headHtml(locale))
    const ld = JSON.parse(doc.querySelector('script[type="application/ld+json"]')!.textContent!)
    const byType = Object.fromEntries(ld['@graph'].map((n: { '@type': string }) => [n['@type'], n]))
    expect(Object.keys(byType)).toEqual(['WebSite', 'ProfilePage', 'Person'])
    expect(byType.ProfilePage).toMatchObject({
      url: pageUrl(locale),
      inLanguage: locale,
      mainEntity: { '@id': byType.Person['@id'] },
      isPartOf: { '@id': byType.WebSite['@id'] },
    })
    // The same person and site on every language version.
    expect(byType.Person['@id']).toBe(`${pageUrl('en')}#person`)
  })

  it('adds the Search Console tag only when a token is configured', () => {
    const tag = parse(headHtml('en')).querySelector('meta[name="google-site-verification"]')
    if (site.googleSiteVerification)
      expect(tag?.getAttribute('content')).toBe(site.googleSiteVerification)
    else expect(tag).toBeNull()
  })
})
