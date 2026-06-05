import { describe, it, expect } from 'vitest'
import { isUnlocked, rewardFor, weekComplete, REWARDS } from '@/rewards/rewards'
import { weekDef } from '@/content/weeks'

describe('rewards unlock on finishing a week', () => {
  it('each reward maps to its week', () => {
    expect(rewardFor(1)?.key).toBe('house')
    expect(rewardFor(2)?.key).toBe('airplane')
    expect(rewardFor(3)?.key).toBe('gorilla')
    expect(rewardFor(4)?.key).toBe('song')
    expect(REWARDS.length).toBeGreaterThanOrEqual(4)
  })

  it('a reward is locked until that week’s finale is seen', () => {
    expect(isUnlocked('house', [])).toBe(false)
    expect(isUnlocked('house', [weekDef(1).finale])).toBe(true)
    // finishing week 1 does NOT unlock week 2's reward
    expect(isUnlocked('airplane', [weekDef(1).finale])).toBe(false)
    expect(isUnlocked('airplane', [weekDef(2).finale])).toBe(true)
    expect(isUnlocked('song', [weekDef(4).finale])).toBe(true)
  })

  it('weekComplete tracks the finale chapter', () => {
    expect(weekComplete(3, [])).toBe(false)
    expect(weekComplete(3, [weekDef(3).finale])).toBe(true)
  })
})
