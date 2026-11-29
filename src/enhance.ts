import type { CtaName } from './lib/analytics'
import { startAnalytics, trackCta } from './lib/analytics'

/**
 * Everything the static page does in the browser: analytics, click tracking, the email notice,
 * scroll reveals, the chat replay and the card spotlight. Each part is optional: without this
 * script the page is complete, nothing is hidden and email buttons are plain mailto: links.
 */
export const enhance = () => {
  startAnalytics(location.hostname)

  // Links carry data-cta="<event>"; one listener tracks them all.
  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest<HTMLElement>('[data-cta]')
    if (link) trackCta(link.dataset.cta as CtaName, { lang: document.documentElement.lang })
  })

  emailNotice()

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if ('IntersectionObserver' in window) {
    revealOnScroll()
    replayChats()
  }
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) followPointer()
}

/** How long the email notice stays up when nobody is pointing at or tabbing through it. */
const NOTICE_MS = 10_000

/**
 * Email buttons stay on the page instead of following mailto:, which does nothing on computers
 * without a mail app. A click copies the address and opens #email-toast, which offers Gmail in
 * a new tab or the mail app (its own mailto: link, which is left alone).
 */
const emailNotice = () => {
  const toast = document.getElementById('email-toast')
  if (!toast) return
  const copied = toast.querySelector<HTMLElement>('[data-toast-copied]')
  let timer = 0

  const hide = () => {
    clearTimeout(timer)
    toast.hidden = true
  }
  const armTimer = () => {
    clearTimeout(timer)
    timer = window.setTimeout(hide, NOTICE_MS)
  }

  toast.querySelector('[data-toast-close]')?.addEventListener('click', hide)
  toast.addEventListener('pointerenter', () => clearTimeout(timer))
  toast.addEventListener('pointerleave', armTimer)
  toast.addEventListener('focusin', () => clearTimeout(timer))
  toast.addEventListener('focusout', armTimer)
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !toast.hidden) hide()
  })

  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="mailto:"]')
    if (!link || toast.contains(link)) return
    event.preventDefault()
    const address = link.getAttribute('href')!.slice('mailto:'.length).split('?')[0]
    // "Copied" only shows once the clipboard write has really happened.
    if (copied) copied.hidden = true
    navigator.clipboard?.writeText(address).then(
      () => {
        if (copied) copied.hidden = false
      },
      () => {}
    )
    toast.hidden = false
    armTimer()
  })
}

const belowFold = (el: Element) => el.getBoundingClientRect().top > window.innerHeight

/**
 * Hides [data-reveal] elements that start below the fold, then shows each one as it scrolls
 * into view (the transitions live in index.css). Anything already on screen at load is never
 * hidden, so the first paint and its contrast stay as rendered.
 */
const revealOnScroll = () => {
  const pending = [...document.querySelectorAll<HTMLElement>('[data-reveal]')].filter(belowFold)
  if (!pending.length) return

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.remove('is-pending')
        observer.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -12% 0px' }
  )
  for (const el of pending) {
    el.classList.add('is-pending')
    observer.observe(el)
  }
}

/** How much of a chat must be on screen before it plays. */
const CHAT_VISIBLE = 0.4
const chatTimers = new WeakMap<HTMLElement, number[]>()

/** Back to the start: every step hidden, ready to play. */
const rewind = (chat: HTMLElement) => {
  for (const id of chatTimers.get(chat) ?? []) clearTimeout(id)
  chatTimers.set(chat, [])
  chat.classList.add('is-playing')
  for (const step of chat.querySelectorAll('.is-on, .is-done'))
    step.classList.remove('is-on', 'is-done')
}

/** Reveals each [data-at] step at its time and marks [data-done] tool calls finished. */
const play = (chat: HTMLElement) => {
  rewind(chat)
  const timers: number[] = []
  for (const step of chat.querySelectorAll<HTMLElement>('[data-at], [data-done]')) {
    if (step.dataset.at)
      timers.push(window.setTimeout(() => step.classList.add('is-on'), Number(step.dataset.at)))
    if (step.dataset.done)
      timers.push(window.setTimeout(() => step.classList.add('is-done'), Number(step.dataset.done)))
  }
  chatTimers.set(chat, timers)
}

/**
 * Plays each [data-chat] conversation when it scrolls into view and rewinds it once it is fully
 * off screen, so it plays again on the way back. A chat on screen at load stays finished until
 * it has left and returned.
 */
const replayChats = () => {
  const chats = [...document.querySelectorAll<HTMLElement>('[data-chat]')]
  if (!chats.length) return
  const ready = new WeakSet<HTMLElement>()

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const chat = entry.target as HTMLElement
        if (!entry.isIntersecting) {
          rewind(chat)
          ready.add(chat)
        } else if (entry.intersectionRatio >= CHAT_VISIBLE && ready.has(chat)) {
          ready.delete(chat)
          play(chat)
        }
      }
    },
    { threshold: [0, CHAT_VISIBLE] }
  )
  for (const chat of chats) {
    if (belowFold(chat)) {
      rewind(chat)
      ready.add(chat)
    }
    observer.observe(chat)
  }
}

/** Feeds the cursor position to .spotlight cards as --mx / --my. */
const followPointer = () => {
  document.addEventListener(
    'pointermove',
    (event) => {
      const card = (event.target as Element | null)?.closest<HTMLElement>('.spotlight')
      if (!card) return
      const box = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${event.clientX - box.left}px`)
      card.style.setProperty('--my', `${event.clientY - box.top}px`)
    },
    { passive: true }
  )
}
