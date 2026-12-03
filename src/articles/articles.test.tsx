import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LOCALES, copy } from '../config/portfolio.config'
import { articles } from '.'

/** Every article in every language, named for the test titles. */
const texts = articles.flatMap((article) =>
  LOCALES.map((locale) => [`${article.id} (${locale})`, article, article.text[locale]] as const)
)

describe('articles', () => {
  it('have unique ids and real dates', () => {
    expect(new Set(articles.map((a) => a.id)).size).toBe(articles.length)
    for (const { id, published, updated } of articles)
      for (const day of [published, ...(updated ? [updated] : [])]) {
        expect(day, id).toMatch(/^\d{4}-\d{2}-\d{2}$/)
        expect(Number.isNaN(Date.parse(day)), id).toBe(false)
      }
  })

  it.each(texts)('%s: every string is filled in, with no placeholders', (_, __, text) => {
    for (const value of [text.title, text.metaTitle, text.description, text.tag]) {
      expect(value.trim()).not.toBe('')
      expect(value).not.toMatch(/\[|\]|\bTODO\b|[Ll]orem ipsum/)
    }
  })

  it.each(texts)('%s: the body is an article, not a stub', (_, __, text) => {
    const { container } = render(<div>{text.body}</div>)
    // The page supplies the h1; the body opens with the answer and is split by h2s.
    expect(container.querySelector('h1')).toBeNull()
    expect(container.firstElementChild!.firstElementChild).toHaveClass('lede')
    expect(container.querySelectorAll('h2').length).toBeGreaterThanOrEqual(4)
    expect(container.textContent!.split(/\s+/).length).toBeGreaterThanOrEqual(600)
    expect(container.textContent).not.toMatch(/\bTODO\b|[Ll]orem ipsum/)
    // It ends by pointing at the contact section that follows it on the page.
    expect(container.querySelector('a[href="#contact"]')).not.toBeNull()
  })

  it.each(texts)('%s: names no price (the site quotes each project)', (_, __, text) => {
    const { container } = render(<div>{text.body}</div>)
    expect(container.textContent).not.toMatch(/[$€]\s?\d|\d\s?(USD|MXN|dólares|dollars|pesos)\b/)
  })
})

describe('article services', () => {
  it.each(articles.map((a) => [a.id, a] as const))(
    '%s offers an item of the services',
    (_, article) => {
      for (const locale of LOCALES) {
        const items = copy[locale].services.items
        expect(Number.isInteger(article.service)).toBe(true)
        expect(article.service).toBeGreaterThanOrEqual(0)
        expect(article.service).toBeLessThan(items.length)
      }
    }
  )
})
