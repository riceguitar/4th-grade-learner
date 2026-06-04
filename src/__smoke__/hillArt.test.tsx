import { renderToString } from 'react-dom/server'
import { describe, it, expect } from 'vitest'
import { STICKERS } from '@/decorate/stickers'
import { OUTDOOR_CATEGORIES } from '@/decorate/outdoorKit'

/**
 * The Hill tray is now ~133 original-SVG stickers (no emoji), grouped by
 * category. These guard the whole set: every piece renders, every kind is
 * unique, Boba & Gizmo are present, and no emoji sneaks back in.
 */

// Surrogate pairs catch the vast majority of emoji (they live above U+FFFF).
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2190}-\u{21FF}\u{2B00}-\u{2BFF}️]/u

describe('Hill art set', () => {
  it('every sticker renders without throwing', () => {
    for (const s of STICKERS) {
      expect(() => renderToString(s.render(s.defaultColor ?? '#5f9e5a', 40)), s.kind).not.toThrow()
    }
  })

  it('has a healthy, unique, categorized set', () => {
    expect(STICKERS.length).toBeGreaterThan(120)
    const kinds = STICKERS.map((s) => s.kind)
    expect(new Set(kinds).size).toBe(kinds.length) // all unique
    const cats = new Set(OUTDOOR_CATEGORIES.map((c) => c.key))
    for (const s of STICKERS) expect(cats.has(s.category), `${s.kind} category`).toBe(true)
  })

  it('includes Boba and Gizmo', () => {
    const kinds = new Set(STICKERS.map((s) => s.kind))
    expect(kinds.has('pet-boba')).toBe(true)
    expect(kinds.has('pet-gizmo')).toBe(true)
  })

  it('renders no emoji in any sticker output', () => {
    for (const s of STICKERS) {
      const html = renderToString(s.render(s.defaultColor ?? '#5f9e5a', 40))
      expect(EMOJI.test(html), `${s.kind} emitted an emoji`).toBe(false)
    }
  })
})
