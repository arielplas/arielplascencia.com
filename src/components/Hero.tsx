import type { FC } from 'react'
import type { Copy } from '../config/portfolio.config'
import { site } from '../config/portfolio.config'
import { mailtoHref } from '../lib/links'
import { ExternalLink } from './ExternalLink'
import { ArrowUpRightIcon, MailIcon } from './Icons'

export const Hero: FC<{ t: Copy }> = ({ t }) => (
  <section
    aria-labelledby="hero-title"
    className="mx-auto flex max-w-[75rem] flex-wrap items-end gap-12 px-5 pt-16 sm:px-12 sm:pt-28 lg:pt-[clamp(4rem,11vh,8rem)]"
  >
    <div className="min-w-0 flex-[3_1_38.75rem]">
      <p className="enter label-caps m-0 mb-6 text-[0.8125rem] text-premium">{t.hero.eyebrow}</p>
      {/* No entrance animation on the title or the paragraph: one of them is the page's largest
          paint, which has to show at once. */}
      <h1
        id="hero-title"
        className="m-0 text-[clamp(3.5rem,9vw,7.75rem)] leading-[0.92] font-extrabold tracking-[-0.045em]"
      >
        {t.hero.titleLead}
        <br />
        <span className="underline-draw text-accent">{t.hero.titleAccent}</span>
      </h1>
      <p className="mt-8 mb-0 max-w-[37.5rem] text-xl leading-relaxed text-text-dim">
        {t.hero.body} <span className="text-text">{t.hero.bodyStrong}</span>
      </p>
      <div className="enter enter-2 mt-10 flex flex-wrap gap-3">
        <a
          href={mailtoHref(t)}
          data-cta="hero_email"
          className="inline-flex min-h-[3.375rem] items-center gap-2.5 rounded-md bg-cta px-6 font-bold text-text no-underline transition-colors hover:bg-cta-hover"
        >
          <MailIcon />
          {t.hero.primaryCta}
        </a>
        <ExternalLink
          href={site.linkedin}
          t={t}
          cta="hero_linkedin"
          className="inline-flex min-h-[3.375rem] items-center gap-2.5 rounded-md border border-line-strong px-6 font-bold text-text no-underline hover:border-premium-dim"
        >
          {t.hero.secondaryCta}
          <ArrowUpRightIcon className="nudge size-4" />
        </ExternalLink>
      </div>
    </div>

    <aside
      aria-labelledby="open-to"
      className="enter enter-3 flex-[1_1_18.75rem] rounded-[10px] border border-premium-dim bg-surface p-7"
    >
      <p id="open-to" className="label-caps m-0 mb-4 text-[0.8125rem] text-premium">
        {t.hero.openTo}
      </p>
      <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-lg font-medium">
        {t.hero.engagements.map((item) => (
          <li key={item} className="flex items-center gap-2.5">
            <span aria-hidden="true" className="size-2 shrink-0 bg-accent" />
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-5 mb-0 border-t border-line pt-4 text-sm text-text-dim">{t.hero.facts}</p>
    </aside>
  </section>
)
