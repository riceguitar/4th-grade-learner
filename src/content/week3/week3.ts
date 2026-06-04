/**
 * week3 — the Week-3 manifest of in-world practice chores for "The Mill &
 * Orchard Lane" (high summer / the harvest). Like Week-1's week1.ts, each mode is
 * "just a story chore wrapped around the same manipulatives", so this is config,
 * not code — `key`/`title`/`mode`/`skill` is everything PracticeScene and the map
 * need to launch a chore and track its attempts against the right gate strand.
 *
 * Value beat: GENEROSITY / fair-sharing. The two chores enact it:
 *   - "Share the Harvest" — divide, so every family carries home the same.
 *   - "Sort the Mill Gears" — factors, so the gears mesh evenly and nothing jams.
 *
 * `mode` matches the practice navigation param + ProblemKind family;
 * `skill` matches the Skill enum the EventLog tracks.
 */

import type { ProblemKind, Skill } from '@/shared/types'

export interface Week3Mode {
  /** Stable id for routing + the map's chore markers. */
  key: string
  /** Warm, in-fiction chore name shown to Alana. */
  title: string
  /** Which manipulative family / generator drives it. */
  mode: ProblemKind
  /** The tracked skill — drives the mastery gate strand. */
  skill: Skill
}

/**
 * The two Week-3 chores. Both enact fair-sharing: dividing the harvest so no one
 * is left short, and sorting the mill gears into even groups so they mesh true.
 */
export const WEEK3_MODES: Week3Mode[] = [
  {
    key: 'harvest',
    title: 'Share the Harvest',
    mode: 'divide',
    skill: 'long_division',
  },
  {
    key: 'gears',
    title: 'Sort the Mill Gears',
    mode: 'factors',
    skill: 'factors',
  },
]
