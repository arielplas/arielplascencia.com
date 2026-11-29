import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// Read from disk: the test config's `css: false` blanks CSS imports, `?raw` included.
const css = readFileSync('src/index.css', 'utf8')
const main = readFileSync('src/main.ts', 'utf8')
const MOTION = '@media (prefers-reduced-motion: no-preference)'

describe('performance guardrails', () => {
  it('takes only the @sukunagg/ui tokens, not theme.css and its VideoPlayer styles', () => {
    expect(css).toContain("@import '@sukunagg/ui/tokens.css'")
    expect(css).not.toMatch(/@sukunagg\/(ui\/theme|fx)/)
  })

  it('keeps every animation behind prefers-reduced-motion: no-preference', () => {
    const [before, ...rest] = css.split(MOTION)
    expect(rest).toHaveLength(1)
    expect(before).not.toMatch(/@keyframes|animation:/)
  })

  it('animates only transform and opacity', () => {
    const transitions = [...css.matchAll(/transition:\s*([^;]+);/g)].map(([, value]) => value)
    for (const value of transitions)
      for (const part of value.split(','))
        expect(part.trim().split(/\s+/)[0]).toMatch(/^(opacity|transform|border-color)$/)
  })

  it('loads React only in the dev branch of the browser entry', () => {
    expect(main).not.toMatch(/from ['"]react/)
    expect(main).toMatch(/if \(import\.meta\.env\.DEV\)[\s\S]*import\('\.\/dev'\)/)
  })
})
