import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LOCALES, LOCALE_PATH, copy, site } from './config/portfolio.config'
import { Page } from './Page'
import { inLocale, routePath, routes } from './routes'

/** Every path the site serves: a link to anything else on the site would be a 404. */
const paths = new Set(routes.map(routePath))

describe.each(routes.map((route) => [routePath(route), route] as const))('Page %s', (_, route) => {
  const t = copy[route.locale]

  it('has exactly one h1', () => {
    render(<Page route={route} />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  it('links only to pages that exist, and to anchors that exist on them', () => {
    const { container } = render(<Page route={route} />)
    for (const a of container.querySelectorAll('a')) {
      const href = a.getAttribute('href')!
      if (/^(https?:|mailto:)/.test(href)) continue
      const [path, anchor] = href.split('#')
      if (path) expect(paths, href).toContain(path)
      // An anchor on this page must be here; one on the home page is checked on that page.
      if (!path && anchor) expect(container.querySelector(`#${anchor}`), href).not.toBeNull()
    }
  })

  it('switches language to the same page, not to the home page', () => {
    render(<Page route={route} />)
    const switcher = screen.getByRole('list', { name: t.nav.language })
    expect(
      within(switcher)
        .getAllByRole('link')
        .map((a) => a.getAttribute('href'))
    ).toEqual(LOCALES.map((l) => routePath(inLocale(route, l))))
    expect(within(switcher).getByRole('link', { current: 'page' })).toHaveAttribute(
      'lang',
      route.locale
    )
  })

  it('sends the section links to the home page from anywhere else', () => {
    render(<Page route={route} />)
    const nav = screen.getByRole('navigation', { name: t.nav.label })
    const services = within(nav).getByRole('link', { name: t.nav.services })
    expect(services).toHaveAttribute(
      'href',
      route.kind === 'home' ? '#services' : `${LOCALE_PATH[route.locale]}#services`
    )
  })

  it('opens every link that leaves the site in a new tab, and says so', () => {
    const { container } = render(<Page route={route} />)
    for (const a of container.querySelectorAll<HTMLAnchorElement>('a[href^="http"]')) {
      expect(a, a.href).toHaveAttribute('target', '_blank')
      expect(a.rel).toContain('noopener')
      expect(a.querySelector('.sr-only')?.textContent).toBe(t.newTab)
    }
  })

  it('ends with the email and LinkedIn call to action, and has no form', () => {
    const { container } = render(<Page route={route} />)
    const contact = container.querySelector('#contact')!
    expect(contact.querySelector(`a[href^="mailto:${site.email}"]`)).not.toBeNull()
    expect(contact.querySelector(`a[href="${site.linkedin}"]`)).not.toBeNull()
    expect(container.querySelector('form, input, textarea')).toBeNull()
  })
})

describe.each(LOCALES)('articles are reachable (%s)', (locale) => {
  const articlePaths = routes
    .filter((r) => r.kind === 'article' && r.locale === locale)
    .map(routePath)

  it('the blog links every article', () => {
    const { container } = render(<Page route={{ kind: 'blog', locale }} />)
    for (const path of articlePaths)
      expect(container.querySelector(`main a[href="${path}"]`), path).not.toBeNull()
  })

  it('the home page links the blog and its first articles', () => {
    const { container } = render(<Page route={{ kind: 'home', locale }} />)
    const blog = routePath({ kind: 'blog', locale })
    expect(container.querySelector(`main a[href="${blog}"]`)).not.toBeNull()
    expect(container.querySelector(`main a[href="${articlePaths[0]}"]`)).not.toBeNull()
  })
})
