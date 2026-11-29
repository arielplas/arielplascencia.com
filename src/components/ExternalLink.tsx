import type { FC, ReactNode } from 'react'
import type { Copy } from '../config/portfolio.config'
import type { CtaName } from '../lib/analytics'

interface ExternalLinkProps {
  href: string
  t: Copy
  /** Analytics event fired on click (see enhance.ts). */
  cta?: CtaName
  className?: string
  children: ReactNode
}

/** A link that leaves the site: opens in a new tab and says so to screen readers. */
export const ExternalLink: FC<ExternalLinkProps> = ({ href, t, cta, className, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" data-cta={cta} className={className}>
    {children}
    <span className="sr-only">{t.newTab}</span>
  </a>
)
