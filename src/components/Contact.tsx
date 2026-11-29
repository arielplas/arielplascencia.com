import type { FC } from 'react'
import type { Copy } from '../config/portfolio.config'
import { site } from '../config/portfolio.config'
import { mailtoHref } from '../lib/links'
import { ExternalLink } from './ExternalLink'
import { ArrowUpRightIcon, MailIcon } from './Icons'

/** The closing call to action: email or LinkedIn, nothing else. */
export const Contact: FC<{ t: Copy }> = ({ t }) => (
  <section
    id="contact"
    aria-labelledby="contact-title"
    className="mt-32 border-y border-accent/30 bg-accent/10"
  >
    <div className="mx-auto flex max-w-[75rem] flex-wrap items-end justify-between gap-10 px-5 py-16 sm:px-12 sm:py-28">
      <h2
        id="contact-title"
        data-reveal
        className="m-0 flex-[1_1_35rem] text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] font-extrabold tracking-[-0.045em] text-text"
      >
        {t.contact.titleLead}
        <br />
        <span className="text-accent">{t.contact.titleTail}</span>
      </h2>
      <div className="flex min-w-[min(100%,18.75rem)] flex-col gap-3">
        <a
          href={mailtoHref(t)}
          data-cta="contact_email"
          className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-md bg-text px-7 font-bold text-bg no-underline hover:bg-premium"
        >
          <MailIcon />
          {site.email}
        </a>
        <ExternalLink
          href={site.linkedin}
          t={t}
          cta="contact_linkedin"
          className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-md border border-text/70 px-7 font-bold text-text no-underline hover:border-text hover:bg-text/10"
        >
          {t.contact.linkedin}
          <ArrowUpRightIcon className="nudge size-4" />
        </ExternalLink>
      </div>
    </div>
  </section>
)
