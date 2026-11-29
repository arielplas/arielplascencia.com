import type { FC } from 'react'
import type { Copy } from '../config/portfolio.config'
import { site } from '../config/portfolio.config'

export const Footer: FC<{ t: Copy }> = ({ t }) => (
  <footer>
    <div className="mx-auto flex max-w-[75rem] flex-wrap items-center justify-between gap-4 px-5 py-6 text-sm text-text-faint sm:px-12">
      <p className="m-0">
        © {new Date().getFullYear()} {site.name} · {t.footer.location}
      </p>
      <ul className="m-0 flex list-none gap-2 p-0">
        <li>
          <a
            href={site.github}
            data-cta="footer_github"
            className="flex min-h-11 items-center px-2 text-text-dim no-underline hover:text-text"
          >
            GitHub
          </a>
        </li>
        <li>
          <a
            href={site.linkedin}
            data-cta="footer_linkedin"
            className="flex min-h-11 items-center px-2 text-text-dim no-underline hover:text-text"
          >
            LinkedIn
          </a>
        </li>
      </ul>
    </div>
  </footer>
)
