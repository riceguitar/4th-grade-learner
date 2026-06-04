import { describe, it, expect } from 'vitest'
import { rotFromPointer, scaleFromPointer, MIN_SCALE, MAX_SCALE } from '@/decorate/handleMath'

describe('rotFromPointer', () => {
  it('reads 0° when the pointer is straight above the centre', () => {
    // pointer directly above centre (smaller y = up on screen) → handle "up" → 0°
    expect(rotFromPointer(100, 100, 100, 50)).toBe(0)
  })
  it('reads 90° when the pointer is to the right', () => {
    expect(rotFromPointer(100, 100, 150, 100)).toBe(90)
  })
  it('reads 180° when the pointer is straight below', () => {
    expect(rotFromPointer(100, 100, 100, 150)).toBe(180)
  })
  it('reads 270° when the pointer is to the left', () => {
    expect(rotFromPointer(100, 100, 50, 100)).toBe(270)
  })
  it('always returns a value in [0,360)', () => {
    for (const [px, py] of [[200, 30], [10, 10], [300, 300], [0, 200]]) {
      const r = rotFromPointer(100, 100, px, py)
      expect(r).toBeGreaterThanOrEqual(0)
      expect(r).toBeLessThan(360)
    }
  })
})

describe('scaleFromPointer', () => {
  it('keeps the base scale when the pointer stays at the start distance', () => {
    expect(scaleFromPointer(0, 0, 100, 0, 100, 1)).toBe(1)
  })
  it('doubles when the pointer moves to twice the start distance', () => {
    expect(scaleFromPointer(0, 0, 200, 0, 100, 1)).toBe(2)
  })
  it('shrinks when the pointer moves inward', () => {
    expect(scaleFromPointer(0, 0, 50, 0, 100, 1)).toBeCloseTo(0.5, 5)
  })
  it('clamps to the allowed range', () => {
    expect(scaleFromPointer(0, 0, 9999, 0, 100, 1)).toBe(MAX_SCALE)
    expect(scaleFromPointer(0, 0, 1, 0, 100, 1)).toBe(MIN_SCALE)
  })
  it('snaps to the nearest 0.05', () => {
    // 1 * (123/100) = 1.23 → snaps to 1.25
    expect(scaleFromPointer(0, 0, 123, 0, 100, 1)).toBe(1.25)
  })
})
