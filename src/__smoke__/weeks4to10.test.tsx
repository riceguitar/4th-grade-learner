import { renderToString } from 'react-dom/server'
import { describe, it, expect } from 'vitest'
import { ProblemSpec } from '@/shared/types'
import {
  genFracEquiv, genFracAddSub, genFracMult, genFracCompare, genDecBuild, genDecCompare,
  genAreaPerimeter, genConvert, genAngle, genClassify,
} from '@/engine/generators2'
import { getChapter } from '@/content/chapters'
import { weekDef, MAX_WEEK } from '@/content/weeks'
import { FractionBar } from '@/manipulatives/FractionBar'
import { DecimalGrid } from '@/manipulatives/DecimalGrid'
import { AngleTool } from '@/manipulatives/AngleTool'
import { AreaPerimeter } from '@/manipulatives/AreaPerimeter'
import { ChoicePicker } from '@/manipulatives/ChoicePicker'

const noop = () => {}
const SEEDS = [1, 2, 3, 7, 13, 42, 99, 100, 256, 1000]

/** Every generated spec must be a valid ProblemSpec with a defined target. */
function valid(spec: unknown) {
  expect(() => ProblemSpec.parse(spec)).not.toThrow()
}

describe('Weeks 4–10 generators are valid + correct', () => {
  it('fraction equivalence: the two fractions are truly equal', () => {
    for (const s of SEEDS) {
      const p = genFracEquiv(s)
      valid(p)
      expect(p.numer! * p.ansDen!).toBe(p.ansNum! * p.denom!) // cross-multiply
      expect(p.target).toBe(`${p.ansNum}/${p.ansDen}`)
    }
  })

  it('fraction add/sub: like denominators, answer is right and non-negative', () => {
    for (const s of SEEDS) {
      const p = genFracAddSub(s)
      valid(p)
      expect(p.denom2).toBe(p.denom)
      const expected = p.op === '-' ? p.numer! - p.numer2! : p.numer! + p.numer2!
      expect(p.ansNum).toBe(expected)
      expect(p.ansNum!).toBeGreaterThanOrEqual(0)
      expect(p.ansDen).toBe(p.denom)
    }
  })

  it('fraction × whole: answer numerator is whole × numerator', () => {
    for (const s of SEEDS) {
      const p = genFracMult(s)
      valid(p)
      expect(p.ansNum).toBe(p.whole! * p.numer!)
      expect(p.ansDen).toBe(p.denom)
    }
  })

  it('multiple-choice generators include the correct answer in options', () => {
    for (const gen of [genFracCompare, genDecCompare, genConvert, genClassify]) {
      for (const s of SEEDS) {
        const p = gen(s)
        valid(p)
        expect(p.options).toBeDefined()
        expect(p.options!.map(String)).toContain(String(p.target))
      }
    }
  })

  it('fraction compare picks the mathematically correct sign', () => {
    for (const s of SEEDS) {
      const p = genFracCompare(s)
      const lhs = p.numer! / p.denom!
      const rhs = p.numer2! / p.denom2!
      const truth = lhs < rhs ? '<' : lhs > rhs ? '>' : '='
      expect(p.target).toBe(truth)
    }
  })

  it('decimals build to hundredths in [0,1]; angles are read true', () => {
    for (const s of SEEDS) {
      const d = genDecBuild(s)
      valid(d)
      expect(d.n!).toBeGreaterThanOrEqual(0)
      expect(d.n!).toBeLessThanOrEqual(1)
      const a = genAngle(s)
      valid(a)
      expect(a.target).toBe(a.n)
      expect(a.n! % 5).toBe(0)
    }
  })

  it('area/perimeter targets are computed correctly', () => {
    for (const s of SEEDS) {
      const p = genAreaPerimeter(s)
      valid(p)
      const expected = p.metric === 'perimeter' ? 2 * (p.a! + p.b!) : p.a! * p.b!
      expect(p.target).toBe(expected)
    }
  })
})

describe('Weeks 4–10 manipulatives render', () => {
  it('each new tool renders for a generated spec without throwing', () => {
    const cases: [React.FC<any>, any][] = [
      [FractionBar, genFracEquiv(1)],
      [FractionBar, genFracAddSub(1)],
      [FractionBar, genFracMult(1)],
      [DecimalGrid, genDecBuild(1)],
      [AngleTool, genAngle(1)],
      [AreaPerimeter, genAreaPerimeter(1)],
      [ChoicePicker, genFracCompare(1)],
      [ChoicePicker, genClassify(1)],
    ]
    for (const [Comp, spec] of cases) {
      expect(() => renderToString(<Comp spec={spec} onAttempt={noop} onComplete={noop} />), spec.kind).not.toThrow()
    }
  })
})

describe('Weeks 4–10 registry + story', () => {
  it('the registry now spans all ten weeks with finales + gates', () => {
    expect(MAX_WEEK).toBe(10)
    for (let n = 4; n <= 10; n++) {
      const wk = weekDef(n)
      expect(wk.num).toBe(n)
      expect(wk.finale).toBe(`w${n}-finale`)
      expect(wk.gate.length).toBeGreaterThan(0)
      expect(wk.practiceModes.length).toBeGreaterThan(0)
    }
  })

  it('every new chapter resolves and has a make + place beat in ch1', () => {
    for (let n = 4; n <= 10; n++) {
      const ch1 = getChapter(`w${n}-ch1`)
      expect(ch1.id).toBe(`w${n}-ch1`)
      expect(ch1.steps.some((s) => s.type === 'make')).toBe(true)
      expect(ch1.steps.some((s) => s.type === 'place')).toBe(true)
      expect(getChapter(`w${n}-finale`).id).toBe(`w${n}-finale`)
    }
  })
})
