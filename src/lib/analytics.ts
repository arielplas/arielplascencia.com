import { inject, track } from '@vercel/analytics'

export type CtaName =
  | 'nav_email'
  | 'hero_email'
  | 'hero_linkedin'
  | 'work_centavos'
  | 'work_sukuna'
  | 'contact_email'
  | 'contact_linkedin'
  | 'email_copy'
  | 'email_linkedin'
  | 'footer_github'
  | 'footer_linkedin'
  | 'article_service_email'
  | 'article_proof_email'
  | 'article_end_email'
  | 'article_end_linkedin'
  | 'article_side_email'
  | 'lang_switch'

// The analytics script only exists on Vercel. Anywhere else (bun run preview, localhost) it
// 404s and logs a console error, which also costs the Lighthouse best-practices score.
const PRODUCTION_HOSTS = ['arielplascencia.com', 'www.arielplascencia.com']

/** Load Vercel Analytics on the production site only. */
export const startAnalytics = (hostname: string) => {
  if (PRODUCTION_HOSTS.includes(hostname)) inject({ mode: 'production' })
}

/** Fire a Vercel Analytics custom event. Never throws; analytics must not break the page. */
export const trackCta = (name: CtaName, props?: Record<string, string | number | boolean>) => {
  try {
    track(name, props)
  } catch {
    // ignore: analytics blocked or not loaded
  }
}
