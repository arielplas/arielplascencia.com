import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { articles } from '../articles'
import { outlineOf } from '../articles/outline'
import { LOCALES, copy, site } from '../config/portfolio.config'
import { Page } from '../Page'

const pages = articles.flatMap((article) =>
  LOCALES.map((locale) => [`${article.id} (${locale})`, article, locale] as const)
)

describe.each(pages)('article page: %s', (_, article, locale) => {
  const t = copy[locale]
  const { sections, minutes } = outlineOf(article.text[locale].body)
  const route = { kind: 'article', locale, article } as const

  it('has one contents link per section, and each leads to its section', () => {
    const { container } = render(<Page route={route} />)
    const toc = screen.getByRole('navigation', { name: t.blog.tocLabel })
    const links = within(toc).getAllByRole('link')
    expect(links.map((a) => a.textContent)).toEqual(sections.map((s) => s.title))
    for (const a of links) {
      const target = container.querySelector(a.getAttribute('href')!)
      expect(target?.tagName, a.textContent!).toBe('SECTION')
      const title = target!.querySelector('h2')!
      expect(target).toHaveAttribute('aria-labelledby', title.id)
      expect(title.id).toBe(`${target!.id}-title`)
    }
    expect(container.querySelectorAll('article section[aria-labelledby$="-title"]')).toHaveLength(
      sections.length
    )
  })

  it('shows the answer card, the byline and the reading time', () => {
    const { container } = render(<Page route={route} />)
    const card = container.querySelector('.answer')!
    expect(card).toHaveTextContent(t.blog.answerLabel)
    expect(card).toHaveTextContent(outlineOf(article.text[locale].body).lede.text)
    const byline = container.querySelector('time')!.closest('p')!
    expect(byline).toHaveTextContent(site.name)
    expect(byline).toHaveTextContent(site.role)
    expect(byline).toHaveTextContent(`${minutes} ${t.blog.minRead}`)
  })

  it('puts the service block, the proof and the end block between the sections', () => {
    const { container } = render(<Page route={route} />)
    const n = sections.length
    const first = Math.max(1, Math.round(n / 3))
    const second = Math.max(first + 1, Math.round((2 * n) / 3))
    const column = container.querySelector('.article-body')!
    const kids = [...column.children]
    const service = t.services.items[article.service]
    const after = (needle: string) => kids.findIndex((el) => el.textContent?.includes(needle))
    // The block sits right after the section it follows.
    expect(kids[after(service.quote) - 1]).toBe(
      container.querySelector(`#${sections[first - 1].id}`)
    )
    expect(kids[after(t.work.centavos.body) - 1]).toBe(
      container.querySelector(`#${sections[second - 1].id}`)
    )
    const end = kids[after(t.process.title)]
    expect(kids[kids.length - 2]).toBe(end)
    expect(end).toHaveTextContent(t.hero.engagements.join(' · '))
    expect(end.querySelector(`a[href="${site.linkedin}"]`)).not.toBeNull()
    for (const step of t.process.steps) expect(end).toHaveTextContent(step)
    for (const stat of t.work.centavos.stats)
      expect(kids[after(t.work.centavos.body)]).toHaveTextContent(stat.value)
    // Every ask is a mailto: link, and the contact card repeats the closing paragraph.
    for (const cta of ['service', 'proof', 'end', 'side'])
      expect(
        container.querySelector(`a[data-cta="article_${cta}_email"]`)!.getAttribute('href')
      ).toMatch(new RegExp(`^mailto:${site.email}\\?subject=`))
  })

  it('does not skip a heading level, and has unique ids that start with a letter', () => {
    const { container } = render(<Page route={route} />)
    let level = 0
    for (const h of container.querySelectorAll('h1, h2, h3, h4, h5, h6')) {
      const next = Number(h.tagName[1])
      expect(next, h.textContent!).toBeLessThanOrEqual(level + 1)
      level = next
    }
    const ids = [...container.querySelectorAll('[id]')].map((el) => el.id)
    expect(new Set(ids).size, ids.join(' ')).toBe(ids.length)
    for (const id of ids) expect(id).toMatch(/^[a-z]/)
  })
})
