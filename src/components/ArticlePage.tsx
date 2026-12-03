import type { FC, ReactNode } from 'react'
import { cloneElement, Fragment, isValidElement } from 'react'
import { articles } from '../articles'
import type { Block, Section } from '../articles/outline'
import { kids, outlineOf } from '../articles/outline'
import { blogPath } from '../articles/slugs'
import type { Article } from '../articles/types'
import type { Locale } from '../config/portfolio.config'
import { LOCALE_PATH, copy, site } from '../config/portfolio.config'
import { mailtoHref } from '../lib/links'
import { ArticleList } from './ArticleList'
import { EndBand, ProofBand, ServiceBand } from './ArticleBands'
import { Contact } from './Contact'
import { ArrowRightIcon, MailIcon } from './Icons'
import { Layout } from './Layout'

/** How many other articles are offered at the end of one. */
const MORE = 3

const DATE_LOCALE: Record<Locale, string> = { en: 'en-US', es: 'es-MX' }

/** "December 2, 2026" / "2 de diciembre de 2026" from YYYY-MM-DD, whatever the build's zone. */
const formatDate = (day: string, locale: Locale) =>
  new Intl.DateTimeFormat(DATE_LOCALE[locale], { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(day)
  )

/** A list whose every item opens with a bold phrase is drawn as a card of titled entries. */
const isTitled = (block: Block) =>
  block.kind === 'ul' &&
  kids(block.node.props.children).every((li) => {
    if (!isValidElement<{ children?: ReactNode }>(li) || li.type !== 'li') return false
    const [first] = kids(li.props.children)
    return isValidElement(first) && first.type === 'strong'
  })

/** One block of a section, as the article wrote it (React renders its links and emphasis). */
const renderBlock = (block: Block, key: number) =>
  cloneElement(block.node, isTitled(block) ? { key, className: 'list-titled' } : { key })

const SIDE_LINK =
  'flex min-h-11 items-center py-1 text-[0.9375rem] leading-[1.35] text-text-dim no-underline hover:text-text'

/** The headline ends in a "?" or "." in the accent colour; any other ending stays plain. */
const Headline: FC<{ title: string }> = ({ title }) => {
  const last = title.slice(-1)
  return /[?.]/.test(last) ? (
    <>
      {title.slice(0, -1)}
      <span className="text-accent">{last}</span>
    </>
  ) : (
    title
  )
}

const Sections: FC<{ sections: Section[]; article: Article; locale: Locale }> = ({
  sections,
  article,
  locale,
}) => {
  const t = copy[locale]
  // The two mid-article blocks sit about a third and two thirds of the way down.
  const first = Math.max(1, Math.round(sections.length / 3))
  const second = Math.max(first + 1, Math.round((sections.length * 2) / 3))
  return sections.map((section, i) => (
    <Fragment key={section.id}>
      <section id={section.id} aria-labelledby={`${section.id}-title`}>
        <h2 id={`${section.id}-title`}>{section.title}</h2>
        {section.blocks.map((block, n) => renderBlock(block, n))}
      </section>
      {i + 1 === first && <ServiceBand t={t} service={article.service} />}
      {i + 1 === second && <ProofBand t={t} />}
    </Fragment>
  ))
}

/** One article: headline, byline, the answer, the text, who wrote it, more to read and contact. */
export const ArticlePage: FC<{ locale: Locale; article: Article }> = ({ locale, article }) => {
  const t = copy[locale]
  const text = article.text[locale]
  const others = articles.filter((other) => other.id !== article.id).slice(0, MORE)
  const { lede, sections, closing, minutes } = outlineOf(text.body)

  return (
    <Layout route={{ kind: 'article', locale, article }}>
      <article aria-labelledby="article-title" className="mx-auto max-w-[75rem] px-5 sm:px-12">
        {/* Never animated: the headline or the first paragraph is this page's largest paint. The
        h1's minimum is 2.25rem: at 2.5rem some titles wrap to a different number of lines in the
        fallback font than in Archivo on common phones, and the page jumps when the font loads. */}
        <header className="pt-8 pb-14 sm:pt-[4.5rem]">
          <p className="label-caps m-0 mb-3 flex flex-wrap items-center gap-x-4">
            <a
              href={blogPath(locale)}
              className="flex min-h-11 items-center text-premium no-underline hover:text-text"
            >
              {t.nav.blog}
            </a>
            <span aria-hidden="true" className="size-1.5 bg-accent" />
            <span className="text-text-dim">{text.tag}</span>
          </p>
          <h1
            id="article-title"
            className="m-0 max-w-[60rem] text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.02] font-extrabold tracking-[-0.035em]"
          >
            <Headline title={text.title} />
          </h1>
          <p className="m-0 mt-7 flex min-h-10 flex-col gap-y-1 text-[0.9375rem] text-text-dim sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3.5">
            <span className="flex flex-wrap items-center gap-x-3.5">
              <span className="font-bold text-text">{site.name}</span>
              <span>{site.role}</span>
            </span>
            <span aria-hidden="true" className="hidden size-1 bg-line-strong sm:block" />
            <span className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
              <time dateTime={article.published}>{formatDate(article.published, locale)}</time>
              {article.updated && (
                <>
                  <span aria-hidden="true" className="size-1 bg-line-strong" />
                  <span>
                    {t.blog.updated}{' '}
                    <time dateTime={article.updated}>{formatDate(article.updated, locale)}</time>
                  </span>
                </>
              )}
              <span aria-hidden="true" className="size-1 bg-line-strong" />
              <span>
                {minutes} {t.blog.minRead}
              </span>
            </span>
          </p>
        </header>

        <div className="lg:grid lg:grid-cols-[minmax(0,45rem)_minmax(18rem,20rem)] lg:gap-x-16">
          <div className="article-body min-w-0">
            <div className="answer rounded-xl border border-line-strong bg-surface p-7">
              <p className="label-caps m-0 mb-3 text-premium">{t.blog.answerLabel}</p>
              <p className="m-0 text-[1.3125rem] leading-[1.5] text-text">
                {lede.node.props.children}
              </p>
            </div>

            <Sections sections={sections} article={article} locale={locale} />

            <EndBand t={t} />

            <aside
              aria-labelledby="author-label"
              className="mt-16 rounded-[10px] border border-premium-dim bg-surface p-7 text-base leading-normal"
            >
              <p id="author-label" className="label-caps m-0 mb-3 text-premium">
                {t.blog.authorLabel}
              </p>
              <p className="m-0 text-xl font-extrabold text-text">{site.name}</p>
              <p className="m-0 mt-2 text-text-dim">{t.blog.authorBio}</p>
              <a
                href={LOCALE_PATH[locale]}
                className="mt-3 inline-flex min-h-11 items-center gap-2 font-bold text-premium no-underline hover:text-text"
              >
                {t.blog.authorLink}
                <ArrowRightIcon className="nudge-x size-4" />
              </a>
            </aside>
          </div>

          {/* Only from lg up: below it the list would come after the article, and the blocks
              inside the text already carry the ask. The contents scroll away; the card stays. */}
          <div className="hidden flex-col gap-5 lg:flex">
            <nav
              aria-labelledby="toc-label"
              className="rounded-xl border border-line bg-tile px-7 py-6"
            >
              <p id="toc-label" className="label-caps m-0 mb-2 text-premium">
                {t.blog.tocLabel}
              </p>
              <ul className="m-0 list-none p-0">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className={SIDE_LINK}>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="sticky top-24 rounded-xl border border-premium-dim bg-surface p-7">
              <p className="label-caps m-0 mb-3 text-premium">{t.nav.cta}</p>
              <p className="m-0 mb-5 text-[1.0625rem] leading-normal text-text">{closing}</p>
              <a
                href={mailtoHref(t)}
                data-cta="article_side_email"
                className="flex min-h-[3.25rem] items-center justify-center gap-2.5 rounded-md bg-cta px-5 text-center font-bold text-text no-underline transition-colors hover:bg-cta-hover"
              >
                <MailIcon />
                {t.hero.primaryCta}
              </a>
            </div>
          </div>
        </div>
      </article>

      <section
        aria-labelledby="more-title"
        className="mx-auto max-w-[75rem] px-5 pt-20 sm:px-12 sm:pt-24"
      >
        <h2 id="more-title" className="label-caps m-0 mb-5 text-[0.8125rem] text-premium">
          {t.blog.more}
        </h2>
        <ArticleList articles={others} locale={locale} heading="h3" />
      </section>
      <Contact t={t} />
    </Layout>
  )
}
