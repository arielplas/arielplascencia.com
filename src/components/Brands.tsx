import type { CSSProperties, FC } from 'react'
import type { Copy } from '../config/portfolio.config'
import { site } from '../config/portfolio.config'

/** Stagger for the scroll reveal, one step per tile. */
const delay = (i: number): CSSProperties => ({ transitionDelay: `${i * 70}ms` })

export const Brands: FC<{ t: Copy }> = ({ t }) => (
  <section
    aria-labelledby="brands-title"
    className="mx-auto max-w-[75rem] px-5 pt-16 sm:px-12 sm:pt-20 lg:pt-[clamp(2.5rem,6vh,5rem)]"
  >
    <h2
      id="brands-title"
      className="label-caps m-0 mb-5 flex items-center gap-2.5 text-[0.8125rem] text-premium"
    >
      <span aria-hidden="true" className="size-2 bg-accent" />
      {t.brands.title}
    </h2>
    <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(9.375rem,1fr))] gap-3 p-0">
      {site.brands.map((brand, i) => {
        const caption = t.brands.captions[brand.id]
        return (
          <li key={brand.id} data-reveal style={delay(i)}>
            <div className="lift flex h-full min-h-[8.25rem] flex-col items-center justify-center gap-2.5 rounded-lg border border-[#5a5a63] bg-[#18181b] px-4 py-5 text-center">
              {brand.logo ? (
                <img
                  src={brand.logo.src}
                  width={brand.logo.width}
                  height={brand.logo.height}
                  // With a caption the name is printed below, so the image would only repeat it.
                  alt={caption ? '' : brand.name}
                  loading="lazy"
                  decoding="async"
                  // In rem, so logos grow with the rest of the page on large screens.
                  style={{ height: `${brand.logo.displayHeight / 16}rem` }}
                  className="block w-auto max-w-[86%] object-contain"
                />
              ) : (
                <span className="text-[0.9375rem] leading-tight font-extrabold tracking-[0.1em] text-premium uppercase">
                  {brand.name}
                </span>
              )}
              {caption && (
                <span className="label-caps leading-tight text-premium">
                  {/* A wordmark already shows the name; a logo gets it spelled out here. */}
                  {brand.logo && brand.name}
                  <span className="mt-1 block text-xs font-normal tracking-normal text-text-dim normal-case">
                    {caption}
                  </span>
                </span>
              )}
            </div>
          </li>
        )
      })}
    </ul>
  </section>
)
