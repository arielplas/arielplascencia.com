import type { FC } from 'react'
import type { Copy } from '../config/portfolio.config'
import { site } from '../config/portfolio.config'
import { gmailHref, mailtoHref } from '../lib/links'
import { ExternalLink } from './ExternalLink'
import { CheckIcon } from './Icons'

/**
 * Shown by enhance.ts when someone clicks an email button: the address is already on their
 * clipboard, and they pick Gmail (new tab) or their mail app. A bare mailto: link does nothing
 * on computers without a mail app, which is most people on webmail.
 */
export const EmailToast: FC<{ t: Copy }> = ({ t }) => (
  <div
    id="email-toast"
    role="status"
    hidden
    className="email-toast fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-[28rem] rounded-xl border border-line-strong bg-surface-2 p-4 shadow-[0_20px_50px_-12px_rgb(0_0_0/0.9)]"
  >
    <div className="flex items-start justify-between gap-3">
      <p className="m-0">
        <span data-toast-copied className="flex items-center gap-1.5 text-sm text-premium">
          <CheckIcon className="size-4" />
          {t.emailToast.copied}
        </span>
        <span className="mt-0.5 block font-bold break-all">{site.email}</span>
      </p>
      <button
        type="button"
        data-toast-close
        aria-label={t.emailToast.close}
        className="-m-1 grid size-11 shrink-0 cursor-pointer place-items-center rounded-md text-xl text-text-dim hover:text-text"
      >
        <span aria-hidden="true">×</span>
      </button>
    </div>
    <div className="mt-3 flex flex-wrap gap-2">
      <ExternalLink
        href={gmailHref(t)}
        t={t}
        cta="email_gmail"
        className="inline-flex min-h-11 items-center rounded-md bg-cta px-4 text-sm font-bold text-text no-underline transition-colors hover:bg-cta-hover"
      >
        {t.emailToast.gmail}
      </ExternalLink>
      <a
        href={mailtoHref(t)}
        data-cta="email_app"
        data-mail-app
        className="inline-flex min-h-11 items-center rounded-md border border-line-strong px-4 text-sm font-bold text-text no-underline hover:border-premium-dim"
      >
        {t.emailToast.app}
      </a>
    </div>
  </div>
)
