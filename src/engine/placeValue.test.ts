import { describe, it, expect } from 'vitest'
import {
  digitsToNumber,
  numberToDigits,
  expandedForm,
  compare,
  POWER_NAMES,
  PLACE_LABELS,
} from '@/engine/placeValue'

describe('digitsToNumber — little-endian (index 0 = ones)', () => {
  it('matches the CONTRACTS example [7,0,4] → 407', () => {
    expect(digitsToNumber([7, 0, 4])).toBe(407)
  })
  it('handles zeros and longer arrays', () => {
    expect(digitsToNumber([0])).toBe(0)
    expect(digitsToNumber([6, 0, 4, 2, 5])).toBe(52406)
    expect(digitsToNumber([])).toBe(0)
  })
})

describe('numberToDigits', () => {
  it('matches the CONTRACTS example 407,3 → [7,0,4]', () => {
    expect(numberToDigits(407, 3)).toEqual([7, 0, 4])
  })
  it('pads with leading zeros and round-trips with digitsToNumber', () => {
    expect(numberToDigits(407, 5)).toEqual([7, 0, 4, 0, 0])
    expect(numberToDigits(52406, 5)).toEqual([6, 0, 4, 2, 5])
    expect(digitsToNumber(numberToDigits(240006, 6))).toBe(240006)
  })
})

describe('expandedForm — high→low, keeps internal zeros', () => {
  it('matches the CONTRACTS example 407 → [400,0,7]', () => {
    expect(expandedForm(407)).toEqual([400, 0, 7])
  })
  it('keeps every internal/trailing zero place', () => {
    expect(expandedForm(0)).toEqual([0])
    expect(expandedForm(52406)).toEqual([50000, 2000, 400, 0, 6])
    expect(expandedForm(240006)).toEqual([200000, 40000, 0, 0, 0, 6])
    expect(expandedForm(1000000)).toEqual([1000000, 0, 0, 0, 0, 0, 0])
  })
})

describe('compare', () => {
  it('returns the right glyph', () => {
    expect(compare(3, 5)).toBe('<')
    expect(compare(5, 3)).toBe('>')
    expect(compare(5, 5)).toBe('=')
  })
  it('defeats the longer-≠-bigger trap by value, not length', () => {
    expect(compare(9000, 12000)).toBe('<')
    expect(compare(8000, 999)).toBe('>')
  })
})

describe('place labels', () => {
  it('orders low→high and stays aligned', () => {
    expect(POWER_NAMES).toEqual([
      'ones',
      'tens',
      'hundreds',
      'thousands',
      'ten-thousands',
      'hundred-thousands',
    ])
    expect(PLACE_LABELS).toEqual([
      'Ones',
      'Tens',
      'Hundreds',
      'Thousands',
      'Ten-Thousands',
      'Hundred-Thousands',
    ])
    expect(POWER_NAMES.length).toBe(PLACE_LABELS.length)
  })
})
