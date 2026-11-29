import type { Copy } from '../config/portfolio.config'
import { site } from '../config/portfolio.config'

/** A mailto: link with the locale's subject line. */
export const mailtoHref = (t: Copy) =>
  `mailto:${site.email}?subject=${encodeURIComponent(t.emailToast.subject)}`

/** Gmail's compose window, addressed and with the subject filled in. */
export const gmailHref = (t: Copy) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}` +
  `&su=${encodeURIComponent(t.emailToast.subject)}`
