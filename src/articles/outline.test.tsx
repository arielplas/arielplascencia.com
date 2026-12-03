import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ExternalLink } from '../components/ExternalLink'
import { LOCALES, copy } from '../config/portfolio.config'
import { articles } from '.'
import { PAGE_IDS, outlineOf, slugify, text } from './outline'

const lede = <p className="lede">The answer.</p>

describe('slugify', () => {
  it('lower-cases, drops accents and turns everything else into dashes', () => {
    expect(slugify('Qué decidir antes de escribir código')).toBe(
      'que-decidir-antes-de-escribir-codigo'
    )
    expect(slugify('“What if someone steals my idea?”')).toBe('what-if-someone-steals-my-idea')
    expect(slugify('Cómo   elegir: ¿tú o ellos?')).toBe('como-elegir-tu-o-ellos')
  })

  it('starts with a letter, because a CSS selector cannot start with a digit', () => {
    expect(slugify('1. Write the problem, not the app')).toBe('write-the-problem-not-the-app')
    expect(slugify('2024')).toBe('section')
  })
})

describe('outlineOf', () => {
  it('opens with the lede, makes one section per h2 and ends with the last paragraph', () => {
    const {
      lede: first,
      sections,
      closing,
    } = outlineOf(
      <>
        {lede}
        <h2>One</h2>
        <p>First.</p>
        <h3>Sub</h3>
        <ul>
          <li>a</li>
        </ul>
        <h2>Two</h2>
        <p>Second.</p>
        <p>Last words.</p>
      </>
    )
    expect(first.text).toBe('The answer.')
    expect(sections.map((s) => [s.id, s.title, s.blocks.map((b) => b.kind)])).toEqual([
      ['one', 'One', ['p', 'h3', 'ul']],
      ['two', 'Two', ['p', 'p']],
    ])
    expect(closing).toBe('Last words.')
  })

  it('opens fragments and arrays inside the body', () => {
    const { sections } = outlineOf([
      lede,
      <>
        <h2 key="a">One</h2>
        <p key="b">Inside a fragment.</p>
      </>,
    ])
    expect(sections[0].blocks).toHaveLength(1)
  })

  it('keeps ids unique and clear of the ids the page already uses', () => {
    const { sections } = outlineOf(
      <>
        {lede}
        <h2>Contact</h2>
        <p>x</p>
        <h2>Same</h2>
        <p>x</p>
        <h2>1. Same</h2>
        <p>x</p>
        <h2>Top</h2>
        <p>x</p>
      </>
    )
    const ids = sections.map((s) => s.id)
    expect(ids).toEqual(['contact-2', 'same', 'same-2', 'top-2'])
    for (const id of ids) expect(PAGE_IDS).not.toContain(id)
  })

  it('refuses a body that does not open with the lede, or has text before the first h2', () => {
    expect(() => outlineOf(<h2>One</h2>)).toThrow(/lede/)
    expect(() =>
      outlineOf(
        <>
          {lede}
          <p>Loose</p>
        </>
      )
    ).toThrow(/first h2/)
  })

  it('counts the visible words only: 220 a minute, rounded up, no "(opens in a new tab)"', () => {
    const t = copy.en
    const link = (
      <ExternalLink href="https://example.com" t={t}>
        three words here
      </ExternalLink>
    )
    expect(text(link)).toBe('three words here')
    const filler = (n: number) => Array.from({ length: n }, () => 'word').join(' ')
    // 1 (lede is 2 words) + heading + paragraph: 2 + 1 + 216 + 3 = 222 words -> 2 minutes
    const two = outlineOf(
      <>
        {lede}
        <h2>Head</h2>
        <p>
          {filler(216)} {link}
        </p>
      </>
    )
    expect(two.words).toBe(222)
    expect(two.minutes).toBe(2)
    // 2 + 1 + 214 + 3 = 220 words -> exactly one minute
    expect(
      outlineOf(
        <>
          {lede}
          <h2>Head</h2>
          <p>
            {filler(214)} {link}
          </p>
        </>
      ).minutes
    ).toBe(1)
  })
})

describe.each(articles.flatMap((a) => LOCALES.map((l) => [`${a.id} (${l})`, a, l] as const)))(
  '%s',
  (_, article, locale) => {
    const body = article.text[locale].body

    it('has one section per h2, each with an id that starts with a letter', () => {
      const { container } = render(<div>{body}</div>)
      const { sections } = outlineOf(body)
      expect(sections.map((s) => s.title)).toEqual(
        [...container.querySelectorAll('h2')].map((h) => h.textContent)
      )
      for (const { id } of sections) expect(id).toMatch(/^[a-z][a-z0-9-]*$/)
      expect(new Set(sections.map((s) => s.id)).size).toBe(sections.length)
    })

    it('has a reading time and a closing paragraph', () => {
      const { minutes, words, closing } = outlineOf(body)
      expect(words).toBeGreaterThanOrEqual(600)
      expect(minutes).toBe(Math.ceil(words / 220))
      expect(closing.length).toBeGreaterThan(0)
      expect(closing).not.toMatch(/opens in a new tab|se abre en una pestaña/i)
    })
  }
)
