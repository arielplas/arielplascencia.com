import { afterEach, describe, expect, it, vi } from 'vitest'
import { intersect } from './test/setup'

vi.mock('./lib/analytics', () => ({ startAnalytics: vi.fn(), trackCta: vi.fn() }))

const { enhance } = await import('./enhance')
const analytics = await import('./lib/analytics')

/** An element whose box starts `top` px below the top of the viewport. */
const box = (top: number, attrs: Record<string, string> = {}, parent: Element = document.body) => {
  const el = document.createElement('div')
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
  el.getBoundingClientRect = () => ({ top }) as DOMRect
  parent.append(el)
  return el
}

afterEach(() => {
  document.body.innerHTML = ''
  vi.useRealTimers()
})

describe('enhance', () => {
  it('only hides reveal targets that start below the fold, and shows them on sight', () => {
    const above = box(100, { 'data-reveal': '' })
    const below = box(window.innerHeight + 200, { 'data-reveal': '' })
    enhance()
    expect(above.classList.contains('is-pending')).toBe(false)
    expect(below.classList.contains('is-pending')).toBe(true)
    intersect(below)
    expect(below.classList.contains('is-pending')).toBe(false)
  })

  it('replays the chat step by step in view, and rewinds it once it leaves', () => {
    vi.useFakeTimers()
    const chat = box(window.innerHeight + 400, { 'data-chat': '' })
    const first = box(0, { 'data-at': '0' }, chat)
    const tool = box(0, { 'data-at': '500', 'data-done': '1400' }, chat)
    enhance()
    expect(chat.classList.contains('is-playing')).toBe(true)

    intersect(chat, 0.1) // barely on screen: not yet
    vi.advanceTimersByTime(2000)
    expect(first.classList.contains('is-on')).toBe(false)

    intersect(chat, 0.5)
    vi.advanceTimersByTime(0)
    expect(first.classList.contains('is-on')).toBe(true)
    expect(tool.classList.contains('is-on')).toBe(false)
    vi.advanceTimersByTime(500)
    expect(tool.className).toBe('is-on')
    vi.advanceTimersByTime(900)
    expect(tool.className).toBe('is-on is-done')

    intersect(chat, 0) // scrolled away: back to the start
    expect(first.classList.contains('is-on')).toBe(false)
    expect(tool.className).toBe('')
  })

  it('leaves a chat that is on screen at load finished', () => {
    const chat = box(100, { 'data-chat': '' })
    enhance()
    expect(chat.classList.contains('is-playing')).toBe(false)
  })

  it('tracks clicks on links that carry data-cta', () => {
    const link = box(0, { 'data-cta': 'hero_email' })
    enhance()
    link.click()
    expect(analytics.trackCta).toHaveBeenCalledWith('hero_email', expect.any(Object))
  })

  it('keeps email buttons on the page: copies the address and opens the notice', async () => {
    const writeText = vi.fn(() => Promise.resolve())
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    document.body.innerHTML = `
      <a id="cta" href="mailto:me@example.com?subject=Hi">Email me</a>
      <div id="email-toast" hidden>
        <span data-toast-copied>Copied</span>
        <button type="button" data-toast-close>Close</button>
        <a id="app" href="mailto:me@example.com?subject=Hi" data-mail-app>Mail app</a>
      </div>`
    enhance()
    const toast = document.getElementById('email-toast')!
    const copied = toast.querySelector<HTMLElement>('[data-toast-copied]')!
    // Runs after enhance's listener: records what it decided, and stops jsdom navigating.
    let prevented: boolean | undefined
    document.addEventListener('click', (event) => {
      prevented = event.defaultPrevented
      event.preventDefault()
    })

    document.getElementById('cta')!.click()
    expect(prevented).toBe(true)
    expect(toast.hidden).toBe(false)
    expect(writeText).toHaveBeenCalledWith('me@example.com')
    await vi.waitFor(() => expect(copied.hidden).toBe(false))

    // The notice's own "mail app" link is a real mailto: and is left alone.
    document.getElementById('app')!.click()
    expect(prevented).toBe(false)

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    expect(toast.hidden).toBe(true)
  })
})
