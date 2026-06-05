import { weekDef } from '@/content/weeks'
import { getProgress } from '@/storage/store'

/**
 * Earned rewards — finishing a region's finale unlocks one delightful, lasting
 * thing for her world. These are gifts, never gates: she can still roam anywhere
 * freely; completing just makes her world a little more alive. Extensible — add
 * Weeks 5–10 here as their rewards are decided.
 */
export type RewardKey = 'house' | 'airplane' | 'gorilla' | 'song'

export interface Reward {
  week: number
  key: RewardKey
  label: string
  blurb: string
}

export const REWARDS: Reward[] = [
  { week: 1, key: 'house', label: 'Build-a-House', blurb: 'You can add and decorate your very own houses on the hill.' },
  { week: 2, key: 'airplane', label: 'The Little Airplane', blurb: 'A friendly airplane now flies across your sky.' },
  { week: 3, key: 'gorilla', label: 'Mr. Gorilla', blurb: 'A silly gorilla now roams around your world.' },
  { week: 4, key: 'song', label: 'The Lanternhaven Song', blurb: 'A cozy little tune now plays on your village screen.' },
]

/** A week is "complete" once its finale chapter has been seen. */
export function weekComplete(week: number, seen: string[] = getProgress().seenChapters ?? []): boolean {
  return seen.includes(weekDef(week).finale)
}

/** The reward earned for finishing a given week (if any). */
export function rewardFor(week: number): Reward | undefined {
  return REWARDS.find((r) => r.week === week)
}

/** True once the week behind this reward has been completed. */
export function isUnlocked(key: RewardKey, seen: string[] = getProgress().seenChapters ?? []): boolean {
  const r = REWARDS.find((x) => x.key === key)
  return r ? weekComplete(r.week, seen) : false
}
