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
const cardTitle = 'm-0 text-[2.75rem] leading-none font-extrabold tracking-[-0.04em]'
const cardLink =
  'mt-auto inline-flex min-h-11 items-center gap-2 self-start font-bold text-premium no-underline hover:text-text'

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
    className="m-0 flex min-h-[21.25rem] flex-[2_1_20rem] flex-col justify-center gap-3.5 bg-surface-2 p-7 sm:p-12 min-[62rem]:p-8 xl:p-12"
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
  const sukuna = t.work.sukuna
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
        {/* Text, phone and chat share a row from 62rem of page width (20 + 16 + 20, plus 6 of side
            padding), where their padding tightens; at tablet widths the chat wraps under the other
            two, on phones all three stack. */}
        <div className="flex min-w-0 flex-[2_1_20rem] flex-col gap-4.5 p-7 sm:p-12 min-[62rem]:p-8 xl:p-12">
          <p className="label-caps m-0 text-premium">{centavos.eyebrow}</p>
          <h3 id="centavos-title" className={cardTitle}>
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
          <ExternalLink href={site.centavosUrl} t={t} cta="work_centavos" className={cardLink}>
            {centavos.link}
            <ArrowUpRightIcon className="nudge size-4" />
          </ExternalLink>
        </div>
        <figure className="m-0 flex flex-[1_1_16rem] flex-col items-center justify-center gap-3.5 px-7 pb-7 sm:px-8 sm:py-12">
          {/* The phone's black frame vanishes on the dark card: the outline follows its corners,
              15.33% of the width (7.21% of the height), at any size. */}
          <img
            src={centavos.screen.src}
            alt={centavos.screen.alt}
            width={520}
            height={1106}
            loading="lazy"
            decoding="async"
            className="block h-auto w-[13rem] rounded-[15.33%/7.21%] border border-line-strong"
          />
          <figcaption className="text-center text-sm text-text-faint">
            {centavos.screen.caption}
          </figcaption>
        </figure>
        <Chat t={t.work.chat} />
      </article>

      <article
        aria-labelledby="sukuna-title"
        data-reveal
        className="mt-6 flex flex-wrap overflow-clip rounded-xl border border-line-strong bg-surface"
      >
        <div className="flex min-w-0 flex-[2_1_24rem] flex-col gap-4.5 p-7 sm:p-12 min-[62rem]:p-8 xl:p-12">
          <p className="label-caps m-0 text-premium">{sukuna.eyebrow}</p>
          <h3 id="sukuna-title" className={cardTitle}>
            Sukuna GG
          </h3>
          <p className="m-0 text-text-dim">{sukuna.body}</p>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-text-dim">
            {sukuna.built.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-2 size-2 shrink-0 bg-accent" />
                {item}
              </li>
            ))}
          </ul>
          <ExternalLink href={site.sukunaUrl} t={t} cta="work_sukuna" className={cardLink}>
            {sukuna.link}
            <ArrowUpRightIcon className="nudge size-4" />
          </ExternalLink>
        </div>
        {/* The screenshot (46 × 28.75rem) is wider than its column and bleeds off the right and
            bottom edges. It is out of the flow, so the frame follows the text column's height; when
            that is the taller one, the image scales up to keep reaching the bottom. */}
        <figure className="m-0 flex min-w-0 flex-[3_1_26rem] flex-col gap-3.5 bg-surface-2 pt-7 pl-7 sm:pt-12 sm:pl-12 min-[62rem]:pt-8 min-[62rem]:pl-8 xl:pt-12 xl:pl-12">
          <figcaption className="pr-7 text-sm text-text-faint">{sukuna.screen.caption}</figcaption>
          <div className="relative min-h-[28.75rem] flex-1 overflow-clip rounded-tl-xl border-t border-l border-line-strong min-[62rem]:min-h-96">
            <img
              src={site.sukunaScreen.small.src}
              srcSet={`${site.sukunaScreen.small.src} ${site.sukunaScreen.small.width}w, ${site.sukunaScreen.large.src} ${site.sukunaScreen.large.width}w`}
              sizes="46rem"
              alt={sukuna.screen.alt}
              width={site.sukunaScreen.small.width}
              height={site.sukunaScreen.small.height}
              loading="lazy"
              decoding="async"
              className="absolute top-0 left-0 h-auto min-h-full w-[46rem] max-w-none min-w-full object-cover object-left-top"
            />
          </div>
        </figure>
      </article>
    </section>
  )
}
