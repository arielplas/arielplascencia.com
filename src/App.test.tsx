import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'
import { LOCALES, copy, site } from './config/portfolio.config'

describe.each(LOCALES)('App (%s)', (locale) => {
  const t = copy[locale]

  it('has one h1 with the hero title', () => {
    render(<App locale={locale} />)
    const [h1] = screen.getAllByRole('heading', { level: 1 })
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(h1).toHaveTextContent(`${t.hero.titleLead}${t.hero.titleAccent}`)
  })

  it('offers email and LinkedIn, and no form', () => {
    const { container } = render(<App locale={locale} />)
    const links = screen.getAllByRole('link')
    expect(links.some((a) => a.getAttribute('href')?.startsWith(`mailto:${site.email}`))).toBe(true)
    expect(links.some((a) => a.getAttribute('href') === site.linkedin)).toBe(true)
    expect(container.querySelector('form, input, textarea')).toBeNull()
  })

  it('opens every link that leaves the site in a new tab, and says so', () => {
    const { container } = render(<App locale={locale} />)
    const external = [...container.querySelectorAll<HTMLAnchorElement>('a[href^="http"]')]
    expect(external.length).toBeGreaterThan(0)
    for (const a of external) {
      expect(a, a.href).toHaveAttribute('target', '_blank')
      expect(a.rel).toContain('noopener')
      expect(a.querySelector('.sr-only')?.textContent).toBe(t.newTab)
    }
  })

  it('pre-fills the subject on every email link, and has the email notice ready', () => {
    const { container } = render(<App locale={locale} />)
    const subject = `?subject=${encodeURIComponent(t.emailToast.subject)}`
    for (const a of container.querySelectorAll('a[href^="mailto:"]'))
      expect(a.getAttribute('href')).toBe(`mailto:${site.email}${subject}`)
    const toast = container.querySelector('#email-toast')
    expect(toast).toHaveAttribute('hidden')
    expect(toast).toHaveTextContent(site.email)
    // Email goes through the visitor's own mail app, never a webmail of our choosing.
    expect(container.querySelector('a[href*="mail.google.com"]')).toBeNull()
  })

  it('marks the current language and links the other one', () => {
    render(<App locale={locale} />)
    const switcher = screen.getByRole('list', { name: t.nav.language })
    const current = within(switcher).getByRole('link', { current: 'page' })
    expect(current).toHaveAttribute('lang', locale)
    expect(within(switcher).getAllByRole('link')).toHaveLength(LOCALES.length)
  })

  it('shows every brand, by logo or by name', () => {
    render(<App locale={locale} />)
    const grid = screen.getByRole('heading', { name: t.brands.title }).nextElementSibling!
    for (const brand of site.brands) expect(grid.textContent + altTexts(grid)).toContain(brand.name)
  })

  it('every image has an alt attribute and every link an href', () => {
    const { container } = render(<App locale={locale} />)
    for (const img of container.querySelectorAll('img')) expect(img.hasAttribute('alt')).toBe(true)
    for (const a of container.querySelectorAll('a')) expect(a.getAttribute('href')).toBeTruthy()
  })
})

const altTexts = (el: Element) => [...el.querySelectorAll('img')].map((i) => i.alt).join(' ')
