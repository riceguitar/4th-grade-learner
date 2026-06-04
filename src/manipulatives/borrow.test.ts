import { describe, it, expect } from 'vitest'
import { applyBorrow, regroupAbove, type SubMark } from '@/manipulatives/BaseTenBundles'

const fresh = (n: number): SubMark[] => Array.from({ length: n }, () => ({ slashedTo: null, plusTen: false }))

describe('applyBorrow (standard-algorithm regrouping)', () => {
  it('borrow into the ones of 37,882 takes 1 from the tens (8 → 7)', () => {
    const a = [3, 7, 8, 8, 2] // high → low
    const m = applyBorrow(fresh(5), a, 4) // ones is index 4
    expect(m[4].plusTen).toBe(true) // ones now reads as 12
    expect(m[3].slashedTo).toBe(7) // tens 8 crossed out → 7
    expect(m[2].slashedTo).toBe(null) // hundreds untouched
  })

  it('borrow chains across zeros: 1000 → 0, 9, 9 with the ones holding the ten', () => {
    const a = [1, 0, 0, 0]
    const m = applyBorrow(fresh(4), a, 3)
    expect(m[3].plusTen).toBe(true)
    expect(m[2].slashedTo).toBe(9)
    expect(m[1].slashedTo).toBe(9)
    expect(m[0].slashedTo).toBe(0)
  })

  it('is a no-op on the left-most column and when already borrowed', () => {
    const a = [5, 4, 3]
    expect(applyBorrow(fresh(3), a, 0)).toEqual(fresh(3))
    const once = applyBorrow(fresh(3), a, 2)
    expect(applyBorrow(once, a, 2)).toEqual(once) // borrowing twice doesn't double-decrement
  })

  it('regroupAbove aligns the borrowed ten with the decremented value above', () => {
    // borrowed-from (8→7) AND borrowed-into → reads as "17", not a stray 1 by the 8
    expect(regroupAbove({ slashedTo: 7, plusTen: true })).toBe('17')
    expect(regroupAbove({ slashedTo: 3, plusTen: false })).toBe('3') // only crossed out
    expect(regroupAbove({ slashedTo: null, plusTen: true })).toBe('') // "1" goes inline (10)
    expect(regroupAbove({ slashedTo: null, plusTen: false })).toBe('')
  })
})
