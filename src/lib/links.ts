import type { Copy } from '../config/portfolio.config'
import { site } from '../config/portfolio.config'

/** A mailto: link with the locale's subject line. */
export const mailtoHref = (t: Copy) =>
  `mailto:${site.email}?subject=${encodeURIComponent(t.emailToast.subject)}`
