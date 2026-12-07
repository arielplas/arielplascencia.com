import { articles } from './articles'
import { LOCALES, copy, pageUrl, site } from './config/portfolio.config'
import type { Route } from './routes'
import { inLocale, routeUrl } from './routes'

const escapeHtml = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!
  )

// Bump when a share image changes: LinkedIn, X, Slack and WhatsApp cache them by URL.
const OG_VERSION = 5

interface PageMeta {
  title: string
  description: string
  /** Share-card title and text; an article shows its full headline there. */
  ogTitle: string
  ogDescription: string
}

/** A page's title and description, for its <head> and for the dev server's tab title. */
export const pageMeta = (route: Route): PageMeta => {
  const t = copy[route.locale]
  switch (route.kind) {
    case 'home':
      return t.meta
    case 'blog':
      return {
        title: t.blog.metaTitle,
        description: t.blog.metaDescription,
        ogTitle: t.blog.metaTitle,
        ogDescription: t.blog.metaDescription,
      }
    case 'article': {
      const text = route.article.text[route.locale]
      return {
        title: text.metaTitle,
        description: text.description,
        ogTitle: text.title,
        ogDescription: text.description,
      }
    }
  }
}

/** The 404 page's title, in both languages: the page shows both. */
export const notFoundTitle = () =>
  ['404', ...LOCALES.map((l) => copy[l].notFound.metaTitle)].join(' · ')

/**
 * The 404 page's <head>: title, description and noindex. It is not a page of the site, so no
 * canonical, hreflang, share cards or JSON-LD. The 404 status already keeps unknown paths out of
 * search; the robots tag covers /404.html itself, which is a real file anyone can open.
 */
export const notFoundHead = (): string =>
  [
    `<title>${escapeHtml(notFoundTitle())}</title>`,
    `<meta name="description" content="${escapeHtml(LOCALES.map((l) => copy[l].notFound.title).join(' '))}" />`,
    `<meta name="robots" content="noindex" />`,
  ].join('\n    ')

/** Title, description, canonical, hreflang, share cards and JSON-LD for a page. */
export const headHtml = (route: Route): string => {
  const { locale } = route
  const t = copy[locale]
  const meta = pageMeta(route)
  const url = routeUrl(route)
  const image = `${site.siteUrl}${t.meta.ogImage}?v=${OG_VERSION}`
  const attr = escapeHtml

  // One graph per page: the site, what this page is, and the person behind both. The @ids let
  // Google merge what every page and language version says about the same person and site.
  const home = pageUrl('en')
  const blogUrl = routeUrl({ kind: 'blog', locale })
  const ids = { website: `${home}#website`, person: `${home}#person`, blog: `${blogUrl}#blog` }
  const website = {
    '@type': 'WebSite',
    '@id': ids.website,
    url: home,
    name: site.name,
    inLanguage: [...LOCALES],
    publisher: { '@id': ids.person },
  }
  const person = {
    '@type': 'Person',
    '@id': ids.person,
    name: site.name,
    url: home,
    image,
    jobTitle: site.role,
    description: t.meta.description,
    email: `mailto:${site.email}`,
    worksFor: { '@type': 'Organization', name: 'Centavos', url: site.centavosUrl },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Instituto Tecnológico de Hermosillo' },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Hermosillo',
      addressRegion: 'Sonora',
      addressCountry: 'MX',
    },
    knowsLanguage: [...LOCALES],
    sameAs: [site.linkedin, site.github],
    knowsAbout: [
      'Product engineering',
      'TypeScript',
      'React',
      'Next.js',
      'React Native',
      'Node.js',
      'Bun',
      'PostgreSQL',
      'LLM features',
      'Model Context Protocol',
    ],
  }
  const articleId = (r: Route) => `${routeUrl(r)}#article`

  /** What this page is: the profile, the blog, or a post with its breadcrumb trail. */
  const pageNodes = (): object[] => {
    switch (route.kind) {
      case 'home':
        return [
          {
            '@type': 'ProfilePage',
            '@id': `${url}#page`,
            url,
            name: meta.title,
            description: meta.description,
            inLanguage: locale,
            isPartOf: { '@id': ids.website },
            mainEntity: { '@id': ids.person },
            primaryImageOfPage: image,
          },
        ]
      case 'blog':
        return [
          {
            '@type': 'Blog',
            '@id': ids.blog,
            url,
            name: meta.title,
            description: meta.description,
            inLanguage: locale,
            isPartOf: { '@id': ids.website },
            author: { '@id': ids.person },
            blogPost: articles.map((article) => ({
              '@id': articleId({ kind: 'article', locale, article }),
            })),
          },
        ]
      case 'article': {
        const { article } = route
        const text = article.text[locale]
        const crumbs = [
          [site.name, pageUrl(locale)],
          [t.nav.blog, blogUrl],
          [text.title, url],
        ]
        return [
          {
            '@type': 'BlogPosting',
            '@id': articleId(route),
            url,
            mainEntityOfPage: url,
            headline: text.title,
            description: text.description,
            inLanguage: locale,
            datePublished: article.published,
            dateModified: article.updated ?? article.published,
            image,
            author: { '@id': ids.person },
            publisher: { '@id': ids.person },
            isPartOf: { '@id': ids.blog },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: crumbs.map(([name, item], i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name,
              item,
            })),
          },
        ]
      }
    }
  }

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [website, ...pageNodes(), person],
  }
  // `<` escaped so the JSON can never close the script tag.
  const jsonLd = JSON.stringify(structuredData).replace(/</g, '\\u003c')

  const articleTags =
    route.kind === 'article'
      ? [
          `<meta property="article:published_time" content="${route.article.published}" />`,
          `<meta property="article:modified_time" content="${route.article.updated ?? route.article.published}" />`,
        ]
      : []

  return [
    `<title>${escapeHtml(meta.title)}</title>`,
    // Search Console ownership check, when a token is set in the config.
    ...(site.googleSiteVerification
      ? [`<meta name="google-site-verification" content="${attr(site.googleSiteVerification)}" />`]
      : []),
    `<meta name="description" content="${attr(meta.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...LOCALES.map(
      (l) => `<link rel="alternate" hreflang="${l}" href="${routeUrl(inLocale(route, l))}" />`
    ),
    `<link rel="alternate" hreflang="x-default" href="${routeUrl(inLocale(route, 'en'))}" />`,
    `<meta property="og:type" content="${route.kind === 'article' ? 'article' : 'website'}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:site_name" content="${attr(site.name)}" />`,
    `<meta property="og:title" content="${attr(meta.ogTitle)}" />`,
    `<meta property="og:description" content="${attr(meta.ogDescription)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:type" content="image/png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${attr(t.meta.ogImageAlt)}" />`,
    `<meta property="og:locale" content="${t.meta.ogLocale}" />`,
    ...LOCALES.filter((l) => l !== locale).map(
      (l) => `<meta property="og:locale:alternate" content="${copy[l].meta.ogLocale}" />`
    ),
    ...articleTags,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${attr(meta.ogTitle)}" />`,
    `<meta name="twitter:description" content="${attr(meta.ogDescription)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${attr(t.meta.ogImageAlt)}" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ')
}
