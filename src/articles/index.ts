import { addAi } from './add-ai'
import { appIdea } from './app-idea'
import { automate } from './automate'
import { mcpServer } from './mcp-server'
import { productEngineer } from './product-engineer'
import type { Article } from './types'

/**
 * Every article, in the order the lists show them: newest first, and the home page shows the
 * first three. To add one: give it slugs in slugs.ts, write its file with both languages, and
 * put it at the top here. The pages, the sitemap and the head tags follow from this list.
 */
export const articles: Article[] = [mcpServer, appIdea, addAi, automate, productEngineer]
