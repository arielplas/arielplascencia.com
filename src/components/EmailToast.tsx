import type { FC } from 'react'
import type { Copy } from '../config/portfolio.config'
import { site } from '../config/portfolio.config'
import { ExternalLink } from './ExternalLink'
import { ArrowUpRightIcon, CheckIcon } from './Icons'

/**
 * The backup card enhance.ts opens right next to an email button. The button itself still opens
 * the visitor's mail app (mailto:); the card is for computers with no mail app set up, where a
 * mailto: does nothing: the address is already copied, and both actions here always work (copy
 * it again, or LinkedIn). Cream on the dark page, so it cannot be missed; a caret points at the
 * button.
 */
export const EmailToast: FC<{ t: Copy }> = ({ t }) => (
  <div
    id="email-toast"
    role="status"
    hidden
    className="email-toast absolute z-[60] w-[min(calc(100vw-2rem),23rem)] rounded-xl bg-text p-5 text-bg shadow-[0_24px_60px_-10px_rgb(0_0_0/0.85)]"
  >
    <div className="flex items-start justify-between gap-3">
      <p className="m-0">
        <span
          data-toast-copied
          className="flex items-center gap-1.5 text-sm font-bold text-accent-deep"
        >
          <CheckIcon className="size-4" />
          {t.emailToast.copied}
        </span>
        <span className="mt-1 block text-lg font-extrabold break-all">{site.email}</span>
      </p>
      <button
        type="button"
        data-toast-close
        aria-label={t.emailToast.close}
        className="-m-2 grid size-11 shrink-0 cursor-pointer place-items-center rounded-md text-2xl text-bg/70 hover:bg-bg/10 hover:text-bg"
      >
        <span aria-hidden="true">×</span>
      </button>
    </div>
    <p className="m-0 mt-2 text-sm leading-snug text-bg/75">{t.emailToast.hint}</p>
    <div className="mt-4 flex flex-wrap gap-2">
      <button
        type="button"
        data-toast-copy
        data-copied-label={t.emailToast.copied}
        data-cta="email_copy"
        className="inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-md border-0 bg-cta px-4 font-bold whitespace-nowrap text-text transition-colors hover:bg-cta-hover"
      >
        {t.emailToast.copyAgain}
      </button>
      <ExternalLink
        href={site.linkedin}
        t={t}
        cta="email_linkedin"
        className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-md border-2 border-bg/80 px-4 font-bold whitespace-nowrap text-bg no-underline hover:bg-bg/10"
      >
        LinkedIn
        <ArrowUpRightIcon className="nudge size-4" />
      </ExternalLink>
    </div>
  </div>
)
