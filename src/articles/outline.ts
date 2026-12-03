import type { ReactElement, ReactNode } from 'react'
import { Fragment, isValidElement } from 'react'

/** Reading speed the "N min read" is counted at, in words per minute. */
export const WORDS_PER_MINUTE = 220

/**
 * Ids the article page uses outside the body. A section never takes one of these (an id must be
 * unique on the page), so the list must hold every id the page uses outside the body.
 * src/components/ArticlePage.test.tsx fails if any id on a page is duplicated.
 */
export const PAGE_IDS = [
  'top',
  'main',
  'article-title',
  'toc-label',
  'author-label',
  'more-title',
  'contact',
  'contact-title',
  'email-toast',
]

type Element = ReactElement<{ children?: ReactNode; className?: string }>

export interface Block {
  kind: 'lede' | 'h2' | 'h3' | 'p' | 'ul' | 'ol'
  node: Element
  /** The words a reader sees; the screen-reader-only "(opens in a new tab)" is left out. */
  text: string
}

export interface Section {
  /** Starts with a letter and is unique on the page; the heading's id is `${id}-title`. */
  id: string
  title: string
  /** Everything under the h2, up to the next one. */
  blocks: Block[]
}

export interface Outline {
  lede: Block
  sections: Section[]
  /** The article's last paragraph, as plain text. */
  closing: string
  words: number
  minutes: number
}

/**
 * The children of a node as a flat list: fragments and arrays are opened, empty values dropped.
 * Function components (ExternalLink) are left as they are, for React to render.
 */
export const kids = (children: ReactNode): ReactNode[] => {
  if (children == null || typeof children === 'boolean') return []
  if (Array.isArray(children)) return children.flatMap(kids)
  if (isValidElement<{ children?: ReactNode }>(children) && children.type === Fragment)
    return kids(children.props.children)
  return [children]
}

/** The visible words of a node. */
export const text = (node: ReactNode): string =>
  kids(node)
    .map((n) => {
      if (typeof n === 'string' || typeof n === 'number') return String(n)
      if (!isValidElement<{ children?: ReactNode; className?: string }>(n)) return ''
      if (n.props.className === 'sr-only') return ''
      return text(n.props.children)
    })
    .join('')

export const countWords = (s: string) => s.trim().split(/\s+/).filter(Boolean).length

/** An id from a heading: lower case, no accents, dashes between words, starting with a letter. */
export const slugify = (heading: string) =>
  heading
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^[^a-z]+/, '')
    .replace(/-+$/, '') || 'section'

/** The top-level blocks of an article body. */
export const blocksOf = (body: ReactNode): Block[] =>
  kids(body).map((n) => {
    if (!isValidElement<{ children?: ReactNode; className?: string }>(n))
      throw new Error('An article body holds elements only (p, h2, h3, ul, ol)')
    const tag = String(n.type)
    const kind = tag === 'p' && n.props.className === 'lede' ? 'lede' : tag
    if (!['lede', 'h2', 'h3', 'p', 'ul', 'ol'].includes(kind))
      throw new Error(`Unexpected element in an article body: ${tag}`)
    return { kind, node: n, text: text(n.props.children) } as Block
  })

/**
 * The lede, one section per h2 (the id is made from the heading) and the closing paragraph.
 * `taken` holds the ids the page already uses.
 */
export const outlineOf = (body: ReactNode, taken: readonly string[] = PAGE_IDS): Outline => {
  const blocks = blocksOf(body)
  const [lede, ...rest] = blocks
  if (lede?.kind !== 'lede') throw new Error('An article body opens with <p className="lede">')

  const used = new Set(taken)
  const sections: Section[] = []
  for (const block of rest) {
    if (block.kind === 'h2') {
      const base = slugify(block.text)
      let id = base
      for (let n = 2; used.has(id) || used.has(`${id}-title`); n++) id = `${base}-${n}`
      used.add(id)
      used.add(`${id}-title`)
      sections.push({ id, title: block.text, blocks: [] })
    } else if (sections.length === 0) {
      throw new Error('An article body has nothing between the lede and the first h2')
    } else {
      sections[sections.length - 1].blocks.push(block)
    }
  }

  const words = blocks.reduce((sum, b) => sum + countWords(b.text), 0)
  return {
    lede,
    sections,
    closing: blocks[blocks.length - 1].text,
    words,
    minutes: Math.ceil(words / WORDS_PER_MINUTE),
  }
}
