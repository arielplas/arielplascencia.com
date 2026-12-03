import type { FC } from 'react'
import type { Copy } from '../config/portfolio.config'
import { site } from '../config/portfolio.config'
import { mailtoHref } from '../lib/links'
import { ExternalLink } from './ExternalLink'
import { ArrowRightIcon, ArrowUpRightIcon, MailIcon } from './Icons'

/**
 * The three blocks that sit inside an article's text: the site's answer to the readers' problem,
 * the proof, and the way to get in touch. They take the red of the contact section, and their
 * headings are <p>s so the page's outline stays the article's own. Light text on the red, never
 * the dim grey.
 */
const BAND = 'mt-12 rounded-xl border border-accent/30 bg-accent/10 text-base leading-normal'
const LABEL = 'label-caps m-0 mb-2 text-premium'
const BUTTON =
  'inline-flex items-center justify-center gap-2.5 rounded-md px-6 text-center font-bold no-underline'
const LIGHT_BUTTON = `${BUTTON} bg-text text-bg hover:bg-premium`

/** The site's answer to one of the problems in "Problems I solve", with a button to write. */
export const ServiceBand: FC<{ t: Copy; service: number }> = ({ t, service }) => {
  const item = t.services.items[service]
  return (
    <div className={`${BAND} flex flex-wrap items-center justify-between gap-x-8 gap-y-5 p-7`}>
      <div className="min-w-0 flex-[1_1_18.75rem]">
        <p className={LABEL}>{item.audience}</p>
        <p className="m-0 text-2xl leading-[1.2] font-extrabold tracking-[-0.02em] text-text">
          “{item.quote}”
        </p>
        <p className="m-0 mt-2 leading-[1.55]">{item.answer}</p>
      </div>
      <a
        href={mailtoHref(t)}
        data-cta="article_service_email"
        className={`${LIGHT_BUTTON} min-h-[3.25rem] flex-none`}
      >
        {t.nav.cta}
        <ArrowRightIcon className="size-4" />
      </a>
    </div>
  )
}

/** Centavos, the product that proves it, next to the ask. */
export const ProofBand: FC<{ t: Copy }> = ({ t }) => {
  const { eyebrow, body, stats } = t.work.centavos
  return (
    <div className={`${BAND} p-7`}>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
        <div className="min-w-0 flex-[1_1_18.75rem]">
          <p className={LABEL}>{eyebrow}</p>
          <p className="m-0 text-2xl leading-[1.2] font-extrabold tracking-[-0.02em] text-text">
            Centavos
          </p>
          <p className="m-0 mt-2 leading-[1.55]">{body}</p>
        </div>
        <a
          href={mailtoHref(t)}
          data-cta="article_proof_email"
          className={`${LIGHT_BUTTON} min-h-[3.25rem] flex-none`}
        >
          <MailIcon />
          {t.hero.primaryCta}
        </a>
      </div>
      <ul className="m-0 mt-6 flex list-none flex-wrap gap-x-12 gap-y-4 border-t border-accent/30 p-0 pt-5">
        {stats.map((stat) => (
          <li key={stat.label}>
            <span className="block text-[1.75rem] leading-[1.1] font-extrabold tracking-[-0.03em] text-text">
              {stat.value}
            </span>
            <span className="mt-1 block text-sm leading-[1.4]">{stat.label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** After the last section: the three steps, who the work is open to, email and LinkedIn. */
export const EndBand: FC<{ t: Copy }> = ({ t }) => (
  <div className={`${BAND} p-9`}>
    <p className="label-caps m-0 mb-3 text-premium">{t.nav.process}</p>
    <p className="m-0 text-[2.125rem] leading-[1.1] font-extrabold tracking-[-0.03em] text-text">
      {t.process.title}
    </p>
    <ol className="m-0 mt-6 flex list-none flex-wrap gap-x-7 gap-y-4 p-0">
      {t.process.steps.map((step, i) => (
        <li key={step} className="flex flex-[1_1_10rem] items-baseline gap-2.5">
          <span aria-hidden="true" className="text-sm font-extrabold text-accent">
            {String(i + 1).padStart(2, '0')}
          </span>
          <span>{step}</span>
        </li>
      ))}
    </ol>
    <p className="m-0 mt-5 text-sm leading-normal">
      <span className="font-bold text-premium">{t.hero.openTo}</span>{' '}
      {t.hero.engagements.join(' · ')}
    </p>
    <div className="mt-7 flex flex-wrap gap-3">
      <a
        href={mailtoHref(t)}
        data-cta="article_end_email"
        className={`${LIGHT_BUTTON} min-h-14 flex-[1_1_13.75rem]`}
      >
        <MailIcon />
        {t.hero.primaryCta}
      </a>
      <ExternalLink
        href={site.linkedin}
        t={t}
        cta="article_end_linkedin"
        className={`${BUTTON} min-h-14 flex-[1_1_13.75rem] border border-text/70 text-text hover:border-text hover:bg-text/10`}
      >
        {t.contact.linkedin}
        <ArrowUpRightIcon className="nudge size-4" />
      </ExternalLink>
    </div>
  </div>
)
