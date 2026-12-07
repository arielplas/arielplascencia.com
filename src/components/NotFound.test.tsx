import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { blogPath } from '../articles/slugs'
import { LOCALES, LOCALE_PATH, copy, site } from '../config/portfolio.config'
import { routePath, routes } from '../routes'
import { NotFound } from './NotFound'

/** Every path the site serves: a link to anything else on the site would be another 404. */
const paths = new Set(routes.map(routePath))

describe('NotFound', () => {
  it('has exactly one h1', () => {
    render(<NotFound />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  it('draws a decorative astronaut beside a title that still reads "404."', () => {
    const { container } = render(<NotFound />)
    const drawing = container.querySelector('main svg[viewBox="0 0 400 190"]')
    expect(drawing).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByRole('heading', { level: 1, name: '404.' })).toBeTruthy()
  })

  it.each(LOCALES)('offers the home page and the blog in %s', (locale) => {
    const { container } = render(<NotFound />)
    const t = copy[locale].notFound
    const tile = container.querySelector<HTMLElement>(`main [lang="${locale}"]`)!
    expect(within(tile).getByRole('heading', { level: 2, name: t.title })).toBeTruthy()
    expect(within(tile).getByRole('link', { name: t.home })).toHaveAttribute(
      'href',
      LOCALE_PATH[locale]
    )
    expect(within(tile).getByRole('link', { name: t.blog })).toHaveAttribute(
      'href',
      blogPath(locale)
    )
  })

  it('links by root-absolute paths to pages that exist, so it works at any URL', () => {
    const { container } = render(<NotFound />)
    for (const a of container.querySelectorAll('a')) {
      const href = a.getAttribute('href')!
      if (/^(https?:|mailto:)/.test(href) || href === '#main') continue
      expect(href, href).toMatch(/^\//)
      expect(paths, href).toContain(href.split('#')[0])
    }
  })

  it('switches language to the two home pages, with neither one current', () => {
    render(<NotFound />)
    const switcher = screen.getByRole('list', { name: copy.en.nav.language })
    const links = within(switcher).getAllByRole('link')
    expect(links.map((a) => a.getAttribute('href'))).toEqual(LOCALES.map((l) => LOCALE_PATH[l]))
    for (const a of links) {
      expect(a).not.toHaveAttribute('aria-current')
      expect(a).toHaveAttribute('data-cta', 'lang_switch')
    }
  })

  it('opens every link that leaves the site in a new tab, and says so', () => {
    const { container } = render(<NotFound />)
    for (const a of container.querySelectorAll<HTMLAnchorElement>('a[href^="http"]')) {
      expect(a, a.href).toHaveAttribute('target', '_blank')
      expect(a.rel).toContain('noopener')
      expect(a.querySelector('.sr-only')?.textContent).toBe(copy.en.newTab)
    }
  })

  it('ends with the email and LinkedIn call to action, and has no form', () => {
    const { container } = render(<NotFound />)
    const contact = container.querySelector('#contact')!
    expect(contact.querySelector(`a[href^="mailto:${site.email}"]`)).not.toBeNull()
    expect(contact.querySelector(`a[href="${site.linkedin}"]`)).not.toBeNull()
    expect(container.querySelector('form, input, textarea')).toBeNull()
  })
})
