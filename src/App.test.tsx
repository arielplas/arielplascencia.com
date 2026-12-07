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

  it('shows the photo in the hero card, with its size set', () => {
    const { container } = render(<App locale={locale} />)
    const img = container.querySelector<HTMLImageElement>('aside picture img')!
    expect(img).toHaveAttribute('src', site.photo.square.src)
    expect(img).toHaveAttribute('alt', site.name)
    expect(img).toHaveAttribute('width', String(site.photo.square.width))
    expect(img).toHaveAttribute('height', String(site.photo.square.height))
    expect(img).not.toHaveAttribute('loading')
    expect(container.querySelector('aside source')).toHaveAttribute(
      'srcset',
      expect.stringContaining(site.photo.card.src)
    )
  })

  it('shows the Centavos screen in its language, with a visible caption', () => {
    render(<App locale={locale} />)
    const { screen: shot } = t.work.centavos
    const img = screen.getByAltText(shot.alt)
    expect(img).toHaveAttribute('src', shot.src)
    expect(img).toHaveAttribute('width', '520')
    expect(img).toHaveAttribute('height', '1106')
    expect(screen.getByText(shot.caption)).toBeVisible()
  })

  it('shows the Sukuna GG client project, without naming the client', () => {
    const { container } = render(<App locale={locale} />)
    const { sukuna } = t.work
    const card = container.querySelector<HTMLElement>('[aria-labelledby="sukuna-title"]')!
    expect(within(card).getByRole('heading', { name: 'Sukuna GG' })).toBeInTheDocument()
    expect(within(card).getByText(sukuna.eyebrow)).toBeInTheDocument()
    for (const item of sukuna.built) expect(within(card).getByText(item)).toBeInTheDocument()
    expect(card.querySelector(`a[href="${site.sukunaUrl}"]`)).toHaveTextContent(sukuna.link)
    const img = within(card).getByAltText(sukuna.screen.alt)
    expect(img).toHaveAttribute('src', site.sukunaScreen.small.src)
    expect(img).toHaveAttribute('srcset', expect.stringContaining(site.sukunaScreen.large.src))
    expect(img).toHaveAttribute('width', String(site.sukunaScreen.small.width))
    expect(img).toHaveAttribute('height', String(site.sukunaScreen.small.height))
    expect(within(card).getByText(sukuna.screen.caption)).toBeVisible()
  })

  it('every image has an alt attribute and every link an href', () => {
    const { container } = render(<App locale={locale} />)
    for (const img of container.querySelectorAll('img')) expect(img.hasAttribute('alt')).toBe(true)
    for (const a of container.querySelectorAll('a')) expect(a.getAttribute('href')).toBeTruthy()
  })
})

const altTexts = (el: Element) => [...el.querySelectorAll('img')].map((i) => i.alt).join(' ')
