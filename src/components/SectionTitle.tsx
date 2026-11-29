import type { FC } from 'react'

/** A section's h2 with the crimson full stop that ends every title. */
export const SectionTitle: FC<{ id: string; children: string }> = ({ id, children }) => (
  <h2
    id={id}
    data-reveal
    className="m-0 mb-10 text-[clamp(2.25rem,4.6vw,3.75rem)] leading-none font-extrabold tracking-[-0.04em]"
  >
    {children}
    <span className="text-accent">.</span>
  </h2>
)
