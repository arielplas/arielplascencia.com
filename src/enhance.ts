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
const NOTICE_MS = 12_000
/** Space between the notice and its button, and between the notice and the screen edge. */
const GAP = 12
const EDGE = 16

/**
 * Opens the notice next to `anchor`: below it, or above when there is no room below, centred
 * on it but kept on screen. Positioned in page coordinates, so it scrolls with the button.
 */
const placeNear = (toast: HTMLElement, anchor: HTMLElement) => {
  toast.hidden = false
  const box = anchor.getBoundingClientRect()
  const width = toast.offsetWidth
  const height = toast.offsetHeight
  const viewport = document.documentElement.clientWidth
  const below = box.bottom + GAP + height <= window.innerHeight - EDGE || box.top - GAP - height < 0
  const left = Math.min(
    Math.max(box.left + box.width / 2 - width / 2, EDGE),
    Math.max(viewport - width - EDGE, EDGE)
  )
  toast.style.left = `${left + window.scrollX}px`
  toast.style.top = `${(below ? box.bottom + GAP : box.top - GAP - height) + window.scrollY}px`
  toast.dataset.placement = below ? 'below' : 'above'
  // The caret points at the middle of the button, wherever the notice had to shift to.
  toast.style.setProperty('--caret-x', `${box.left + box.width / 2 - left}px`)
}

/** How long the copy button says "copied" before going back to its label. */
const COPIED_MS = 1800

/**
 * Email buttons open the visitor's mail app (their mailto: is followed as usual). Because a
 * mailto: does nothing on computers without a mail app, the click also copies the address and
 * opens #email-toast next to the button as a backup, whose actions always work: copy the
 * address again, or LinkedIn.
 */
const emailNotice = () => {
  const toast = document.getElementById('email-toast')
  if (!toast) return
  const copied = toast.querySelector<HTMLElement>('[data-toast-copied]')
  const copyButton = toast.querySelector<HTMLElement>('[data-toast-copy]')
  let timer = 0
  let opener: HTMLElement | null = null
  let address = ''

  /** Copies the address; "copied" only shows once the clipboard write really happened. */
  const copy = () =>
    navigator.clipboard?.writeText(address).then(
      () => {
        if (copied) copied.hidden = false
        return true
      },
      () => false
    ) ?? Promise.resolve(false)

  if (copyButton) {
    const label = copyButton.textContent ?? ''
    let reset = 0
    copyButton.addEventListener('click', () => {
      void copy().then((ok) => {
        if (!ok) return
        copyButton.textContent = copyButton.dataset.copiedLabel ?? label
        clearTimeout(reset)
        reset = window.setTimeout(() => (copyButton.textContent = label), COPIED_MS)
      })
    })
  }

  const hide = ({ restoreFocus = false } = {}) => {
    clearTimeout(timer)
    if (toast.hidden) return
    toast.hidden = true
    if (restoreFocus) opener?.focus()
  }
  const armTimer = () => {
    clearTimeout(timer)
    timer = window.setTimeout(hide, NOTICE_MS)
  }

  toast
    .querySelector('[data-toast-close]')
    ?.addEventListener('click', () => hide({ restoreFocus: true }))
  toast.addEventListener('pointerenter', () => clearTimeout(timer))
  toast.addEventListener('pointerleave', armTimer)
  toast.addEventListener('focusin', () => clearTimeout(timer))
  toast.addEventListener('focusout', armTimer)
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') hide({ restoreFocus: true })
  })
  window.addEventListener('resize', () => hide())

  document.addEventListener('click', (event) => {
    if (!toast.isConnected) return
    const target = event.target as Element | null
    const link = target?.closest<HTMLAnchorElement>('a[href^="mailto:"]')
    if (!link || toast.contains(link)) {
      // A click anywhere else closes it.
      if (!toast.hidden && !toast.contains(target)) hide()
      return
    }
    // No preventDefault: the mail app opens, and the card is the fallback.
    opener = link
    address = link.getAttribute('href')!.slice('mailto:'.length).split('?')[0]
    if (copied) copied.hidden = true
    void copy()
    placeNear(toast, link)
    // Keyboard users land on the copy button; mouse users see no focus ring there.
    copyButton?.focus({ preventScroll: true })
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
