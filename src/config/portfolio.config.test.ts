import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { LOCALES, LOCALE_PATH, copy, pageUrl, site } from './portfolio.config'

/** Every string in a value, with its path, e.g. ["hero.engagements.0", "Fixed-scope projects"]. */
const strings = (value: unknown, path = ''): [string, string][] => {
  if (typeof value === 'string') return [[path, value]]
  if (value && typeof value === 'object')
    return Object.entries(value).flatMap(([key, v]) => strings(v, path ? `${path}.${key}` : key))
  return []
}

describe('portfolio config', () => {
  it('Spanish has exactly the strings English has, none empty', () => {
    const en = strings(copy.en).map(([path]) => path)
    for (const locale of LOCALES) {
      const entries = strings(copy[locale])
      expect(entries.map(([path]) => path)).toEqual(en)
      for (const [path, text] of entries) expect(text.trim(), `${locale}: ${path}`).not.toBe('')
    }
  })

  it('ships no placeholders', () => {
    for (const locale of LOCALES)
      for (const [path, text] of strings(copy[locale]))
        // Case-sensitive: Spanish "todo" (everything) is fine, a "TODO" note is not.
        expect(text, `${locale}: ${path}`).not.toMatch(/\[|\]|\bTODO\b|[Ll]orem ipsum/)
  })

  it('links are https', () => {
    for (const url of [site.siteUrl, site.linkedin, site.github, site.centavosUrl, site.sukunaUrl])
      expect(url).toMatch(/^https:\/\//)
  })

  it('brand ids are unique (they are React keys)', () => {
    const ids = site.brands.map((b) => b.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('every logo file exists in public/ with a positive size', () => {
    for (const { logo, name } of site.brands) {
      if (!logo) continue
      expect(existsSync(`public${logo.src}`), `${name}: public${logo.src}`).toBe(true)
      expect(logo.width * logo.height * logo.displayHeight).toBeGreaterThan(0)
    }
  })

  it('the photo and the project screens exist in public/', () => {
    const files = [
      ...Object.values(site.photo).map((photo) => photo.src),
      ...Object.values(site.sukunaScreen).map((shot) => shot.src),
      ...LOCALES.map((locale) => copy[locale].work.centavos.screen.src),
    ]
    for (const src of files) expect(existsSync(`public${src}`), `public${src}`).toBe(true)
  })

  it('brand captions only name brands that exist', () => {
    const ids = new Set(site.brands.map((b) => b.id))
    for (const locale of LOCALES)
      for (const id of Object.keys(copy[locale].brands.captions)) expect(ids).toContain(id)
  })

  it('English lives at the root and every other locale under its own folder', () => {
    expect(LOCALE_PATH.en).toBe('/')
    expect(pageUrl('es')).toBe('https://arielplascencia.com/es/')
  })
})
