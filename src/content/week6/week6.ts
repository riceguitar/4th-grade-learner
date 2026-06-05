/**
 * week6 — the Week-6 manifest of in-world practice chores for "The Candle Loft"
 * (first cool nights / the chandler). Like Week-3's week3.ts, each mode is "just a
 * story chore wrapped around the same manipulatives", so this is config, not code:
 * `key`/`title`/`mode`/`skill` is everything PracticeScene and the map need to
 * launch a chore and track its attempts against the right gate strand.
 *
 * Value beat: PERSEVERANCE / careful repeated work. The chore enacts it:
 *   - "Pour the Candles" — multiply a fraction of a cup of wax by a whole number
 *     of candles, a little at a time, until the whole batch is counted true.
 *
 * `mode` matches the practice navigation param + ProblemKind family;
 * `skill` matches the Skill enum the EventLog tracks.
 */

import type { ProblemKind, Skill } from '@/shared/types'

export interface Week6Mode {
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
 * The Week-6 chore. It enacts perseverance: pouring each candle a little at a
 * time, counting the wax whole, the same true work repeated until the batch is done.
 */
export const WEEK6_MODES: Week6Mode[] = [
  {
    key: 'candles',
    title: 'Pour the Candles',
    mode: 'frac_mult',
    skill: 'fraction_multiply',
  },
]
