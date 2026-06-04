import { describe, it, expect } from 'vitest'
import { toWords, commas } from '@/engine/numberWords'

describe('toWords — exact contract cases', () => {
  it('matches the CONTRACTS examples verbatim', () => {
    expect(toWords(0)).toBe('zero')
    expect(toWords(407)).toBe('Four hundred seven')
    expect(toWords(240006)).toBe('Two hundred forty thousand, six')
    expect(toWords(52406)).toBe('Fifty-two thousand, four hundred six')
    expect(toWords(1000000)).toBe('one million')
  })

  it('handles teens, tens with hyphens, and round numbers', () => {
    expect(toWords(7)).toBe('Seven')
    expect(toWords(13)).toBe('Thirteen')
    expect(toWords(20)).toBe('Twenty')
    expect(toWords(42)).toBe('Forty-two')
    expect(toWords(100)).toBe('One hundred')
    expect(toWords(1000)).toBe('One thousand')
  })

  it('keeps the placeholder zero invisible in words (47 vs 407)', () => {
    expect(toWords(47)).toBe('Forty-seven')
    expect(toWords(470)).toBe('Four hundred seventy')
    expect(toWords(4007)).toBe('Four thousand, seven')
  })
})

describe('commas', () => {
  it('groups by thousands using en-US locale', () => {
    expect(commas(0)).toBe('0')
    expect(commas(407)).toBe('407')
    expect(commas(52406)).toBe('52,406')
    expect(commas(240006)).toBe('240,006')
    expect(commas(1000000)).toBe('1,000,000')
  })
})
