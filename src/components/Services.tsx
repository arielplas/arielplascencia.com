import type { FC } from 'react'
import type { Copy } from '../config/portfolio.config'
import { SectionTitle } from './SectionTitle'

export const Services: FC<{ t: Copy }> = ({ t }) => (
  <section
    id="services"
    aria-labelledby="services-title"
    className="mx-auto max-w-[75rem] px-5 pt-28 sm:px-12 sm:pt-32"
  >
    <SectionTitle id="services-title">{t.services.title}</SectionTitle>
    {/* The 2px gaps over a line-coloured ground draw the grid's hairlines. */}
    <ul className="m-0 grid list-none gap-0.5 overflow-clip rounded-xl border border-line-soft bg-line-soft p-0 md:grid-cols-2">
      {t.services.items.map((item, i) => (
        <li
          key={item.audience}
          data-reveal
          style={{ transitionDelay: `${(i % 2) * 90}ms` }}
          className="spotlight flex flex-col gap-3 bg-tile p-8 sm:p-10"
        >
          <div className="flex items-baseline justify-between gap-4">
            <span
              aria-hidden="true"
              className="text-[2.75rem] leading-none font-extrabold tracking-[-0.04em] text-accent"
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="label-caps text-premium">{item.audience}</span>
          </div>
          <h3 className="m-0 text-[1.75rem] leading-tight font-extrabold tracking-[-0.025em]">
            “{item.quote}”
          </h3>
          <p className="m-0 text-text-dim">{item.answer}</p>
        </li>
      ))}
    </ul>
  </section>
)
