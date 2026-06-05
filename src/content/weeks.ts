/**
 * The week registry — the spine of the multi-week journey. Each week is a region
 * of Lanternhaven with its own story chapters, a finale, its cozy practice chores,
 * and a mastery gate. The map, chapter scene, and finale all read the CURRENT
 * week from here, so adding Weeks 4–7 later is just another entry.
 */

import type { ProblemKind, Skill } from '@/shared/types'
import {
  type GateSpec, WEEK1_GATE, WEEK2_GATE, WEEK3_GATE, WEEK4_GATE, WEEK5_GATE,
  WEEK6_GATE, WEEK7_GATE, WEEK8_GATE, WEEK9_GATE, WEEK10_GATE,
} from '@/engine/mastery'
import { WEEK1 } from '@/content/week1/week1'
import { WEEK2_MODES } from '@/content/week2/week2'
import { WEEK3_MODES } from '@/content/week3/week3'
import { WEEK4_MODES } from '@/content/week4/week4'
import { WEEK5_MODES } from '@/content/week5/week5'
import { WEEK6_MODES } from '@/content/week6/week6'
import { WEEK7_MODES } from '@/content/week7/week7'
import { WEEK8_MODES } from '@/content/week8/week8'
import { WEEK9_MODES } from '@/content/week9/week9'
import { WEEK10_MODES } from '@/content/week10/week10'

export interface PracticeMode {
  key: string
  title: string
  mode: ProblemKind
  skill: Skill
}

export interface WeekDef {
  num: number
  id: string
  /** The region's name (shown on the map). */
  title: string
  season: string
  /** Ordered story chapters she reads (intro / build), before the finale. */
  storyChapters: string[]
  /** The finale chapter id (only reachable once the gate is met). */
  finale: string
  practiceModes: PracticeMode[]
  gate: GateSpec[]
}

export const MAX_WEEK = 10

export const WEEKS: Record<number, WeekDef> = {
  1: {
    num: 1, id: 'week1', title: 'Lantern Square', season: 'late spring — the welcome',
    storyChapters: ['ch1', 'ch2'], finale: 'ch3',
    practiceModes: [...WEEK1.practiceModes] as PracticeMode[], gate: WEEK1_GATE,
  },
  2: {
    num: 2, id: 'week2', title: 'The Workshops Row', season: 'early summer — building begins',
    storyChapters: ['w2-ch1'], finale: 'w2-finale',
    practiceModes: WEEK2_MODES, gate: WEEK2_GATE,
  },
  3: {
    num: 3, id: 'week3', title: 'The Mill & Orchard Lane', season: 'high summer — the harvest',
    storyChapters: ['w3-ch1'], finale: 'w3-finale',
    practiceModes: WEEK3_MODES, gate: WEEK3_GATE,
  },
  4: {
    num: 4, id: 'week4', title: 'Ribbon Row', season: 'late summer — the weaver’s lane',
    storyChapters: ['w4-ch1'], finale: 'w4-finale',
    practiceModes: WEEK4_MODES, gate: WEEK4_GATE,
  },
  5: {
    num: 5, id: 'week5', title: 'The Bakehouse', season: 'late summer — the warm ovens',
    storyChapters: ['w5-ch1'], finale: 'w5-finale',
    practiceModes: WEEK5_MODES, gate: WEEK5_GATE,
  },
  6: {
    num: 6, id: 'week6', title: 'The Candle Loft', season: 'first cool nights — the chandler',
    storyChapters: ['w6-ch1'], finale: 'w6-finale',
    practiceModes: WEEK6_MODES, gate: WEEK6_GATE,
  },
  7: {
    num: 7, id: 'week7', title: 'The Coin Mint', season: 'autumn — the counting house',
    storyChapters: ['w7-ch1'], finale: 'w7-finale',
    practiceModes: WEEK7_MODES, gate: WEEK7_GATE,
  },
  8: {
    num: 8, id: 'week8', title: 'The Builder’s Yard', season: 'autumn — raising the new hall',
    storyChapters: ['w8-ch1'], finale: 'w8-finale',
    practiceModes: WEEK8_MODES, gate: WEEK8_GATE,
  },
  9: {
    num: 9, id: 'week9', title: 'The Stained-Glass Workshop', season: 'late autumn — the great window',
    storyChapters: ['w9-ch1'], finale: 'w9-finale',
    practiceModes: WEEK9_MODES, gate: WEEK9_GATE,
  },
  10: {
    num: 10, id: 'week10', title: 'The Festival of Lanterns', season: 'first frost — the village gathers',
    storyChapters: ['w10-ch1'], finale: 'w10-finale',
    practiceModes: WEEK10_MODES, gate: WEEK10_GATE,
  },
}

export function weekDef(num: number): WeekDef {
  return WEEKS[num] ?? WEEKS[1]
}

/** If `chapterId` is some week's finale, return that week's number — so the
 * finale beat resolves to the right region no matter which week she jumped to. */
export function weekForFinale(chapterId: string): number | undefined {
  return Object.values(WEEKS).find((w) => w.finale === chapterId)?.num
}
