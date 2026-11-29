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

// Listeners a test adds to `document` itself, removed after it so they cannot see later tests.
let testListeners = new AbortController()

afterEach(() => {
  document.body.innerHTML = ''
  vi.useRealTimers()
  testListeners.abort()
  testListeners = new AbortController()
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

  describe('email notice', () => {
    const setup = () => {
      const writeText = vi.fn(() => Promise.resolve())
      Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
      document.body.innerHTML = `
        <a id="cta" href="mailto:me@example.com?subject=Hi">Email me</a>
        <p id="elsewhere">Some text</p>
        <div id="email-toast" hidden>
          <span data-toast-copied>Copied</span>
          <button type="button" data-toast-close>Close</button>
          <button type="button" id="copy" data-toast-copy data-copied-label="Copied!">Copy email</button>
        </div>`
      const cta = document.getElementById('cta')!
      cta.getBoundingClientRect = () =>
        ({ top: 100, bottom: 140, left: 200, width: 160, height: 40 }) as DOMRect
      enhance()
      // Runs after enhance's listener: records what it decided, and stops jsdom navigating.
      const seen = { prevented: undefined as boolean | undefined }
      document.addEventListener(
        'click',
        (event) => {
          seen.prevented = event.defaultPrevented
          event.preventDefault()
        },
        { signal: testListeners.signal }
      )
      return { writeText, cta, seen, toast: document.getElementById('email-toast')! }
    }

    it('opens the mail app, copies the address and shows the card next to the button', async () => {
      const { writeText, cta, seen, toast } = setup()
      cta.click()
      // The mailto: is followed: the visitor's default mail app opens.
      expect(seen.prevented).toBe(false)
      expect(toast.hidden).toBe(false)
      expect(toast.dataset.placement).toBe('below')
      expect(toast.style.top).toBe(`${140 + 12}px`)
      expect(writeText).toHaveBeenCalledWith('me@example.com')
      await vi.waitFor(() =>
        expect(toast.querySelector<HTMLElement>('[data-toast-copied]')!.hidden).toBe(false)
      )
      expect(document.activeElement?.id).toBe('copy')
    })

    it('copies again from the card and says so on the button', async () => {
      vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
      const { writeText, cta, toast } = setup()
      cta.click()
      const copy = document.getElementById('copy')!
      copy.click()
      expect(writeText).toHaveBeenCalledTimes(2)
      expect(toast.hidden).toBe(false)
      await vi.waitFor(() => expect(copy.textContent).toBe('Copied!'))
      vi.advanceTimersByTime(1800)
      expect(copy.textContent).toBe('Copy email')
    })

    it('closes on Escape, back to the button that opened it', () => {
      const { cta, toast } = setup()
      cta.click()
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
      expect(toast.hidden).toBe(true)
      expect(document.activeElement).toBe(cta)
    })

    it('closes on a click anywhere else', () => {
      const { cta, toast } = setup()
      cta.click()
      document.getElementById('elsewhere')!.click()
      expect(toast.hidden).toBe(true)
    })
  })
})
