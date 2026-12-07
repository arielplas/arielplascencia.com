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

    {/* The card sits beside the text from 66.5rem of page width: 38.75 (text) + 3 (gap) + 18.75
        (card) + 6 (side padding). Media queries count the scrollbar too, so the switch waits until
        68rem. From there the photo bleeds to the card's edges and fills the height the text column
        leaves; below it the photo stays small, because a full-width one would be the page's largest
        paint on phones. */}
    <aside
      aria-labelledby="open-to"
      className="enter enter-3 flex flex-[1_1_18.75rem] flex-col overflow-clip rounded-[10px] border border-premium-dim bg-surface min-[68rem]:self-stretch"
    >
      <div className="flex items-center gap-4 px-7 pt-7 min-[68rem]:relative min-[68rem]:min-h-40 min-[68rem]:flex-1 min-[68rem]:p-0">
        <picture className="shrink-0">
          <source
            media="(min-width: 68rem)"
            srcSet={`${site.photo.card.src} ${site.photo.card.width}w, ${site.photo.card2x.src} ${site.photo.card2x.width}w`}
            sizes="23.5rem"
            width={site.photo.card.width}
            height={site.photo.card.height}
          />
          <img
            src={site.photo.square.src}
            width={site.photo.square.width}
            height={site.photo.square.height}
            alt={site.name}
            decoding="async"
            className="block size-24 rounded-lg min-[68rem]:absolute min-[68rem]:inset-0 min-[68rem]:size-full min-[68rem]:rounded-none min-[68rem]:object-cover min-[68rem]:object-[50%_14%]"
          />
        </picture>
        <div className="min-w-0 min-[68rem]:hidden">
          <p className="m-0 text-lg font-bold">{site.name}</p>
          <p className="m-0 text-sm text-text-dim">{site.role}</p>
        </div>
      </div>
      <div className="px-7 pt-5 pb-7 min-[68rem]:pt-6">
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
      </div>
    </aside>
  </section>
)
