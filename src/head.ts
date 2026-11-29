import type { Locale } from './config/portfolio.config'
import { LOCALES, copy, pageUrl, site } from './config/portfolio.config'

const escapeHtml = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!
  )

// Bump when a share image changes: LinkedIn, X, Slack and WhatsApp cache them by URL.
const OG_VERSION = 5

/** Title, description, canonical, hreflang, share cards and JSON-LD for a locale's page. */
export const headHtml = (locale: Locale): string => {
  const { meta } = copy[locale]
  const url = pageUrl(locale)
  const image = `${site.siteUrl}${meta.ogImage}?v=${OG_VERSION}`
  const attr = escapeHtml

  // One graph: the site, this language's profile page, and the person it is about. The @ids let
  // Google merge what both language versions say about the same person and site.
  const home = pageUrl('en')
  const ids = { website: `${home}#website`, person: `${home}#person`, page: `${url}#page` }
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': ids.website,
        url: home,
        name: site.name,
        inLanguage: [...LOCALES],
        publisher: { '@id': ids.person },
      },
      {
        '@type': 'ProfilePage',
        '@id': ids.page,
        url,
        name: meta.title,
        description: meta.description,
        inLanguage: locale,
        isPartOf: { '@id': ids.website },
        mainEntity: { '@id': ids.person },
        primaryImageOfPage: image,
      },
      {
        '@type': 'Person',
        '@id': ids.person,
        name: site.name,
        url: home,
        image,
        jobTitle: 'Senior Product Engineer',
        description: meta.description,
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
      },
    ],
  }
  // `<` escaped so the JSON can never close the script tag.
  const jsonLd = JSON.stringify(structuredData).replace(/</g, '\\u003c')

  return [
    `<title>${escapeHtml(meta.title)}</title>`,
    // Search Console ownership check, when a token is set in the config.
    ...(site.googleSiteVerification
      ? [`<meta name="google-site-verification" content="${attr(site.googleSiteVerification)}" />`]
      : []),
    `<meta name="description" content="${attr(meta.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...LOCALES.map((l) => `<link rel="alternate" hreflang="${l}" href="${pageUrl(l)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${pageUrl('en')}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:site_name" content="${attr(site.name)}" />`,
    `<meta property="og:title" content="${attr(meta.ogTitle)}" />`,
    `<meta property="og:description" content="${attr(meta.ogDescription)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:type" content="image/png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${attr(meta.ogImageAlt)}" />`,
    `<meta property="og:locale" content="${meta.ogLocale}" />`,
    ...LOCALES.filter((l) => l !== locale).map(
      (l) => `<meta property="og:locale:alternate" content="${copy[l].meta.ogLocale}" />`
    ),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${attr(meta.ogTitle)}" />`,
    `<meta name="twitter:description" content="${attr(meta.ogDescription)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${attr(meta.ogImageAlt)}" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ')
}
