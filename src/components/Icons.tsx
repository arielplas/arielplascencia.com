import type { FC } from 'react'

interface IconProps {
  className?: string
}

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

export const MailIcon: FC<IconProps> = ({ className = 'size-[1.125rem]' }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
)

export const CheckIcon: FC<IconProps> = ({ className = 'size-3.5' }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

export const ImageIcon: FC<IconProps> = ({ className = 'size-4' }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-5-5L5 21" />
  </svg>
)

/** A three-quarter ring; spun by CSS while a chat tool call is running. */
export const SpinnerIcon: FC<IconProps> = ({ className = 'size-3.5' }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
    <path d="M21 12a9 9 0 1 1-9-9" />
  </svg>
)

/** Right arrow for links to another page of the site. Add `nudge-x` to move it on hover. */
export const ArrowRightIcon: FC<IconProps> = ({ className = 'size-5' }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
)

/** Up-right arrow for links that leave the page. Add `nudge` to move it on hover. */
export const ArrowUpRightIcon: FC<IconProps> = ({ className = 'size-4' }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
)
