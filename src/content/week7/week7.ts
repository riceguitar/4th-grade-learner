/**
 * week7 — the Week-7 manifest of in-world practice chores for "The Coin Mint"
 * (autumn / the counting house). Like Week-3's week3.ts, each mode is "just a
 * story chore wrapped around the same manipulatives", so this is config, not code:
 * `key`/`title`/`mode`/`skill` is everything PracticeScene and the map need to
 * launch a chore and track its attempts against the right gate strand.
 *
 * Value beat: HONESTY with money & exact measure. The two chores enact it:
 *   - "Shade the Coin-Grid" — build a decimal true to the hundredth, no box more.
 *   - "Which Weighs More?" — compare decimals on the scale, so the count is fair.
 *
 * `mode` matches the practice navigation param + ProblemKind family;
 * `skill` matches the Skill enum the EventLog tracks.
 */

import type { ProblemKind, Skill } from '@/shared/types'

export interface Week7Mode {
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
 * The two Week-7 chores. Both enact honest measure: shading a coin to its exact
 * hundredth so no one is shorted, and weighing two amounts on the scale to tell
 * truly which is more.
 */
export const WEEK7_MODES: Week7Mode[] = [
  {
    key: 'mint',
    title: 'Shade the Coin-Grid',
    mode: 'dec_build',
    skill: 'decimal_understand',
  },
  {
    key: 'weigh',
    title: 'Which Weighs More?',
    mode: 'dec_compare',
    skill: 'decimal_compare',
  },
]
