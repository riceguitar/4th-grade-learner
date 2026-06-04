/**
 * The week registry — the spine of the multi-week journey. Each week is a region
 * of Lanternhaven with its own story chapters, a finale, its cozy practice chores,
 * and a mastery gate. The map, chapter scene, and finale all read the CURRENT
 * week from here, so adding Weeks 4–7 later is just another entry.
 */

import type { ProblemKind, Skill } from '@/shared/types'
import { type GateSpec, WEEK1_GATE, WEEK2_GATE, WEEK3_GATE } from '@/engine/mastery'
import { WEEK1 } from '@/content/week1/week1'
import { WEEK2_MODES } from '@/content/week2/week2'
import { WEEK3_MODES } from '@/content/week3/week3'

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

export const MAX_WEEK = 3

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
}

export function weekDef(num: number): WeekDef {
  return WEEKS[num] ?? WEEKS[1]
}
