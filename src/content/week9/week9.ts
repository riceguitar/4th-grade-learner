/**
 * week9 — the Week-9 manifest of in-world practice chores for "The Stained-Glass
 * Workshop" (late autumn / the great window). Like Week-3's week3.ts, each mode is
 * "just a story chore wrapped around the same manipulatives", so this is config,
 * not code — `key`/`title`/`mode`/`skill` is everything PracticeScene and the map
 * need to launch a chore and track its attempts against the right gate strand.
 *
 * Value beat: BEAUTY & ORDER — creation made lovely, every piece set true.
 * The two chores enact it:
 *   - "Read the Angles" — measure each shard, so it meets its neighbour true.
 *   - "Sort the Glass Shapes" — classify lines and triangles, so the picture holds.
 *
 * `mode` matches the practice navigation param + ProblemKind family;
 * `skill` matches the Skill enum the EventLog tracks.
 */

import type { ProblemKind, Skill } from '@/shared/types'

export interface Week9Mode {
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
 * The two Week-9 chores. Both enact beauty & order: reading each shard's angle so
 * it meets its neighbour true, and sorting the glass shapes so the picture holds.
 */
export const WEEK9_MODES: Week9Mode[] = [
  {
    key: 'angles',
    title: 'Read the Angles',
    mode: 'angle',
    skill: 'angle_measure',
  },
  {
    key: 'shapes',
    title: 'Sort the Glass Shapes',
    mode: 'classify',
    skill: 'classify_geometry',
  },
]
