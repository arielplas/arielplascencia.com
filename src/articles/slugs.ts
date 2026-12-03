import type { Locale } from '../config/portfolio.config'
import { LOCALE_PATH } from '../config/portfolio.config'

/**
 * Each article's URL segment in each language. Every language aims at the phrase people type in
 * that language, so the two slugs of an article are not translations of each other. They live
 * apart from the article files so that articles can link to one another without importing each
 * other. Changing a slug changes a public URL: leave published ones alone.
 */
export const ARTICLE_SLUGS = {
  mcpServer: { en: 'mcp-server-for-your-app', es: 'que-es-un-servidor-mcp' },
  appIdea: { en: 'app-idea-no-programming-skills', es: 'tengo-una-idea-para-una-app' },
  addAi: { en: 'how-to-add-ai-to-your-app', es: 'como-integrar-ia-en-tu-app' },
  automate: { en: 'automate-data-entry-with-ai', es: 'automatizar-tareas-repetitivas-con-ia' },
  productEngineer: {
    en: 'product-engineer-vs-software-engineer',
    es: 'que-es-un-product-engineer',
  },
} as const satisfies Record<string, Record<Locale, string>>

export type ArticleId = keyof typeof ARTICLE_SLUGS

/** Path of the article list in a language: /blog/ or /es/blog/. */
export const blogPath = (locale: Locale) => `${LOCALE_PATH[locale]}blog/`

/** Path of an article in a language. */
export const articlePath = (id: ArticleId, locale: Locale) =>
  `${blogPath(locale)}${ARTICLE_SLUGS[id][locale]}/`
