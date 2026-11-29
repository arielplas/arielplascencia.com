import type { Locale } from './config/portfolio.config'
import { LOCALES, copy, pageUrl, site } from './config/portfolio.config'

const escapeHtml = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!
  )

// Bump when a share image changes: LinkedIn, X, Slack and WhatsApp cache them by URL.
const OG_VERSION = 3

/** Title, description, canonical, hreflang, share cards and JSON-LD for a locale's page. */
export const headHtml = (locale: Locale): string => {
  const { meta } = copy[locale]
  const url = pageUrl(locale)
  const image = `${site.siteUrl}${meta.ogImage}?v=${OG_VERSION}`
  const attr = escapeHtml

  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    url,
    image,
    jobTitle: 'Product Engineer',
    email: `mailto:${site.email}`,
    worksFor: { '@type': 'Organization', name: 'Centavos', url: site.centavosUrl },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Hermosillo',
      addressRegion: 'Sonora',
      addressCountry: 'MX',
    },
    sameAs: [site.linkedin, site.github],
    knowsAbout: [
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
  // `<` escaped so the JSON can never close the script tag.
  const jsonLd = JSON.stringify(person).replace(/</g, '\\u003c')

  return [
    `<title>${escapeHtml(meta.title)}</title>`,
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
