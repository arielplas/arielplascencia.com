import type { FC } from 'react'
import App from './App'
import { ArticlePage } from './components/ArticlePage'
import { BlogIndex } from './components/BlogIndex'
import type { Route } from './routes'

/** The page a route stands for. Used by the build (entry-server.tsx) and the dev server. */
export const Page: FC<{ route: Route }> = ({ route }) => {
  switch (route.kind) {
    case 'home':
      return <App locale={route.locale} />
    case 'blog':
      return <BlogIndex locale={route.locale} />
    case 'article':
      return <ArticlePage locale={route.locale} article={route.article} />
  }
}
