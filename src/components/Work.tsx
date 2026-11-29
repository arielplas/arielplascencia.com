import type { FC } from 'react'
import type { Copy } from '../config/portfolio.config'
import { site } from '../config/portfolio.config'
import { ExternalLink } from './ExternalLink'
import { ArrowUpRightIcon, CheckIcon, ImageIcon, SpinnerIcon } from './Icons'
import { SectionTitle } from './SectionTitle'

const userBubble =
  'm-0 max-w-[80%] self-end rounded-[14px_14px_4px_14px] bg-text px-4 py-3 text-bg origin-bottom-right'
const claudeBubble =
  'm-0 rounded-[14px_14px_14px_4px] bg-[#26262b] px-4 py-3 text-text origin-bottom-left'

/** Claude's "typing" dots, shown over a reply's slot until the reply lands. */
const Typing: FC<{ at: number }> = ({ at }) => (
  <span
    data-typing
    data-at={at}
    aria-hidden="true"
    className="absolute top-0 left-0 hidden items-center gap-1.5 rounded-[14px_14px_14px_4px] bg-[#26262b] px-4 py-4"
  >
    <i className="size-1.5 rounded-full bg-text-dim" />
    <i className="size-1.5 rounded-full bg-text-dim" />
    <i className="size-1.5 rounded-full bg-text-dim" />
  </span>
)

/**
 * The Claude chat from Centavos' MCP server. The markup is the finished conversation; when it
 * scrolls into view enhance.ts replays it, revealing each `data-at` element at that many ms and
 * marking `data-done` steps finished. Every step keeps its space, so the replay never shifts
 * the layout.
 */
const Chat: FC<{ t: Copy['work']['chat'] }> = ({ t }) => (
  <figure
    aria-label={t.label}
    className="m-0 flex min-h-[21.25rem] flex-[1_1_26.25rem] flex-col justify-center gap-3.5 bg-surface-2 p-7 sm:p-12"
  >
    <div data-chat className="flex flex-col gap-3.5">
      <p data-at={0} lang="es" className={userBubble}>
        {t.user}
      </p>
      <p
        data-at={500}
        data-done={1400}
        className="m-0 inline-flex items-center gap-2 self-start rounded-md border border-line-strong px-3 py-2 text-sm text-text-dim"
      >
        <SpinnerIcon className="chat-spinner size-3.5 text-accent" />
        <CheckIcon className="chat-check size-3.5 text-accent" />
        {t.tool}
      </p>
      <div className="relative max-w-[80%] self-start">
        <p data-at={2300} data-reply lang="es" className={claudeBubble}>
          {t.reply}
        </p>
        <Typing at={1500} />
      </div>
      <p data-at={3300} className={`${userBubble} inline-flex items-center gap-2`}>
        <ImageIcon className="size-4" />
        {t.photo}
      </p>
      <div className="relative max-w-[80%] self-start">
        <p data-at={5000} data-reply lang="es" className={claudeBubble}>
          {t.photoReply}
        </p>
        <Typing at={3900} />
      </div>
    </div>
    <figcaption className="mt-2 text-sm text-text-faint">{t.caption}</figcaption>
  </figure>
)

export const Work: FC<{ t: Copy }> = ({ t }) => {
  const centavos = t.work.centavos
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="mx-auto max-w-[75rem] px-5 pt-28 sm:px-12 sm:pt-32"
    >
      <SectionTitle id="work-title">{t.work.title}</SectionTitle>

      <article
        aria-labelledby="centavos-title"
        data-reveal
        className="flex flex-wrap overflow-clip rounded-xl border border-premium-dim bg-surface"
      >
        <div className="flex min-w-0 flex-[1_1_28.75rem] flex-col gap-4.5 p-7 sm:p-12">
          <p className="label-caps m-0 text-premium">{centavos.eyebrow}</p>
          <h3
            id="centavos-title"
            className="m-0 text-[2.75rem] leading-none font-extrabold tracking-[-0.04em]"
          >
            Centavos
          </h3>
          <p className="m-0 text-text-dim">{centavos.body}</p>
          <dl className="m-0 mt-2 flex flex-wrap gap-x-10 gap-y-5">
            {centavos.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="text-sm text-text-dim">{stat.label}</dt>
                <dd className="m-0 text-[2.5rem] leading-tight font-extrabold tracking-[-0.04em] text-accent">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
          <ExternalLink
            href={site.centavosUrl}
            t={t}
            cta="work_centavos"
            className="mt-auto inline-flex min-h-11 items-center gap-2 self-start font-bold text-premium no-underline hover:text-text"
          >
            {centavos.link}
            <ArrowUpRightIcon className="nudge size-4" />
          </ExternalLink>
        </div>
        <Chat t={t.work.chat} />
      </article>
    </section>
  )
}
