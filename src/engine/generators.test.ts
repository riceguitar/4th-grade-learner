import { describe, it, expect } from 'vitest'
import {
  genBuild,
  genRead,
  genCompare,
  genRound,
  genAddSub,
  type Band,
} from '@/engine/generators'
import { ProblemSpec } from '@/shared/types'
import { toWords } from '@/engine/numberWords'
import { compare } from '@/engine/placeValue'

const BANDS: Band[] = ['easy', 'medium', 'hard']
const SEEDS = Array.from({ length: 40 }, (_, i) => i * 7 + 1)

describe('all generators produce valid ProblemSpecs', () => {
  it('passes zod validation across many seeds & bands', () => {
    for (const seed of SEEDS) {
      for (const band of BANDS) {
        expect(() => ProblemSpec.parse(genBuild(seed, band))).not.toThrow()
        expect(() => ProblemSpec.parse(genRead(seed, band))).not.toThrow()
        expect(() => ProblemSpec.parse(genCompare(seed, band))).not.toThrow()
      }
      expect(() => ProblemSpec.parse(genRound(seed))).not.toThrow()
      expect(() => ProblemSpec.parse(genAddSub(seed))).not.toThrow()
    }
  })
})

describe('determinism — same seed ⇒ identical spec', () => {
  it('is stable for every generator', () => {
    for (const seed of SEEDS) {
      expect(genBuild(seed, 'medium')).toEqual(genBuild(seed, 'medium'))
      expect(genRead(seed, 'hard')).toEqual(genRead(seed, 'hard'))
      expect(genCompare(seed, 'easy')).toEqual(genCompare(seed, 'easy'))
      expect(genRound(seed, 'thousand')).toEqual(genRound(seed, 'thousand'))
      expect(genRound(seed)).toEqual(genRound(seed))
      expect(genAddSub(seed)).toEqual(genAddSub(seed))
    }
  })
})

describe('genBuild', () => {
  it('targets stay ≤ 1,000,000 and homes = digit count', () => {
    for (const seed of SEEDS) {
      for (const band of BANDS) {
        const s = genBuild(seed, band)
        expect(s.skill).toBe('place_value_build')
        expect(s.kind).toBe('build')
        const target = s.target as number
        expect(typeof target).toBe('number')
        expect(target).toBeGreaterThanOrEqual(0)
        expect(target).toBeLessThanOrEqual(1000000)
        expect(s.homes).toBe(String(target).length)
        expect(s.prompt.length).toBeGreaterThan(0)
      }
    }
  })
})

describe('genRead', () => {
  it('target is the word form; 3 distinct options include the answer', () => {
    for (const seed of SEEDS) {
      const s = genRead(seed, 'medium')
      expect(s.skill).toBe('place_value_read')
      expect(s.kind).toBe('read')
      expect(typeof s.n).toBe('number')
      expect(s.target).toBe(toWords(s.n as number))
      expect(s.options).toBeDefined()
      const opts = s.options as string[]
      expect(opts.length).toBe(3)
      expect(new Set(opts).size).toBe(3) // all distinct
      expect(opts).toContain(s.target)
    }
  })
})

describe('genCompare', () => {
  it('target glyph matches compare(a,b); options are < > =', () => {
    for (const seed of SEEDS) {
      for (const band of BANDS) {
        const s = genCompare(seed, band)
        expect(s.skill).toBe('compare')
        expect(s.kind).toBe('compare')
        const a = s.a as number
        const b = s.b as number
        expect(s.target).toBe(compare(a, b))
        expect(s.options).toEqual(['<', '>', '='])
        expect(a).toBeLessThanOrEqual(1000000)
        expect(b).toBeLessThanOrEqual(1000000)
      }
    }
  })

  it('produces a longer-≠-bigger trap at least sometimes', () => {
    let sawTrap = false
    for (const seed of SEEDS) {
      const s = genCompare(seed, 'easy')
      const a = String(s.a)
      const b = String(s.b)
      if (a.length !== b.length) {
        sawTrap = true
        break
      }
    }
    expect(sawTrap).toBe(true)
  })
})

describe('genRound', () => {
  it('honors the place, posts bracket n, halfway rounds up', () => {
    for (const seed of SEEDS) {
      const s = genRound(seed, 'thousand')
      expect(s.skill).toBe('round')
      expect(s.kind).toBe('round')
      expect(s.place).toBe('thousand')
      const { n, low, high, mid } = s as {
        n: number
        low: number
        high: number
        mid: number
      }
      expect(low).toBeLessThan(n)
      expect(n).toBeLessThan(high)
      expect(high - low).toBe(1000)
      expect(mid).toBe(low + 500)
      expect(high).toBeLessThanOrEqual(1000000)
      const expected = n - low >= 500 ? high : low
      expect(s.target).toBe(expected)
    }
  })

  it('respects an explicit ten-thousand place', () => {
    const s = genRound(123, 'ten-thousand')
    expect(s.place).toBe('ten-thousand')
    expect((s.high as number) - (s.low as number)).toBe(10000)
  })

  it('picks a place itself when none is given', () => {
    const s = genRound(99)
    expect(['ten', 'hundred', 'thousand', 'ten-thousand']).toContain(s.place)
  })
})

describe('genAddSub', () => {
  it('subtraction stays non-negative; results ≤ 1,000,000; regrouping present', () => {
    for (const seed of SEEDS) {
      const s = genAddSub(seed)
      expect(s.skill).toBe('add_sub_regroup')
      expect(s.kind).toBe('addsub')
      const a = s.a as number
      const b = s.b as number
      const op = s.op as '+' | '-'
      const target = s.target as number
      expect(target).toBeLessThanOrEqual(1000000)
      if (op === '+') {
        expect(target).toBe(a + b)
        expect((a % 10) + (b % 10)).toBeGreaterThanOrEqual(10) // forced carry
      } else {
        expect(a).toBeGreaterThanOrEqual(b)
        expect(target).toBe(a - b)
        expect(target).toBeGreaterThanOrEqual(0)
        expect(a % 10).toBeLessThan(b % 10) // forced borrow
      }
    }
  })
})
