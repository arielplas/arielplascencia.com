import type { FC } from 'react'
import type { Copy } from '../config/portfolio.config'
import { SectionTitle } from './SectionTitle'

export const Process: FC<{ t: Copy }> = ({ t }) => (
  <section
    id="process"
    aria-labelledby="process-title"
    className="mx-auto max-w-[75rem] px-5 pt-28 sm:px-12 sm:pt-32"
  >
    <SectionTitle id="process-title">{t.process.title}</SectionTitle>
    <ol className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
      {t.process.steps.map((step, i) => (
        <li
          key={step}
          data-reveal
          style={{ transitionDelay: `${i * 90}ms` }}
          className={`border-t-[3px] pt-7 ${i === 0 ? 'border-accent' : 'border-line-strong'}`}
        >
          <span className="label-caps text-[0.8125rem] text-premium">
            {t.process.step} {i + 1}
          </span>
          <p className="m-0 mt-2 text-[1.625rem] leading-tight font-extrabold tracking-[-0.025em]">
            {step}
          </p>
        </li>
      ))}
    </ol>
    <p className="m-0 mt-7 text-text-dim">{t.process.note}</p>
  </section>
)
