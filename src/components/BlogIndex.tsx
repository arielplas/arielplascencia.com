import type { FC } from 'react'
import { articles } from '../articles'
import type { Locale } from '../config/portfolio.config'
import { copy } from '../config/portfolio.config'
import { ArticleList } from './ArticleList'
import { Contact } from './Contact'
import { Layout } from './Layout'

/** /blog/: every article, newest first, then the same closing call to action as the home page. */
export const BlogIndex: FC<{ locale: Locale }> = ({ locale }) => {
  const t = copy[locale]
  return (
    <Layout route={{ kind: 'blog', locale }}>
      <section
        aria-labelledby="blog-title"
        className="mx-auto max-w-[75rem] px-5 pt-14 sm:px-12 sm:pt-24"
      >
        {/* Never animated: the title or the intro is this page's largest paint. */}
        <h1
          id="blog-title"
          className="m-0 text-[clamp(3rem,7vw,6rem)] leading-[0.95] font-extrabold tracking-[-0.045em]"
        >
          {t.blog.title}
          <span className="text-accent">.</span>
        </h1>
        <p className="mt-6 mb-12 max-w-[40rem] text-xl leading-relaxed text-text-dim">
          {t.blog.intro}
        </p>
        <ArticleList articles={articles} locale={locale} heading="h2" descriptions />
      </section>
      <Contact t={t} />
    </Layout>
  )
}
